-- Drop the old TEXT-parameter overload that conflicts with the JSONB version
DROP FUNCTION IF EXISTS public.submit_business_documents(uuid, text);

-- Ensure the JSONB version exists and is authoritative
CREATE OR REPLACE FUNCTION public.submit_business_documents(
  p_business_id UUID,
  p_docs        JSONB   -- [{document_type: "...", file_url: "..."}]
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID;
  v_doc     JSONB;
BEGIN
  v_user_id := auth.uid();

  IF v_user_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Not authenticated');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM businesses
    WHERE id = p_business_id AND owner_id = v_user_id
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Not authorized');
  END IF;

  -- Replace all previous documents for this business (clean re-submission)
  DELETE FROM business_documents WHERE business_id = p_business_id;

  FOR v_doc IN SELECT * FROM jsonb_array_elements(p_docs)
  LOOP
    INSERT INTO business_documents (business_id, document_type, file_url)
    VALUES (
      p_business_id,
      v_doc->>'document_type',
      v_doc->>'file_url'
    );
  END LOOP;

  -- Reset verification status so admin sees the fresh submission
  UPDATE businesses
  SET verification_status = 'pending', updated_at = NOW()
  WHERE id = p_business_id;

  RETURN jsonb_build_object('success', true);
END;
$$;
