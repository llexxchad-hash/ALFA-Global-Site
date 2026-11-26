-- ===== RPC FUNCTIONS FOR HANDYLINK APP =====

-- 1. Verify admin password (bcrypt compare)
CREATE OR REPLACE FUNCTION verify_admin_password(admin_username text, input_password text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  stored_hash text;
BEGIN
  SELECT password_hash INTO stored_hash
  FROM admins
  WHERE username = admin_username AND is_active = true;

  IF stored_hash IS NULL THEN
    RETURN false;
  END IF;

  RETURN stored_hash = extensions.crypt(input_password, stored_hash);
END;
$$;

-- 2. Increment unread count on conversations (avoids race conditions)
CREATE OR REPLACE FUNCTION increment_unread(conv_id uuid, field text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF field = 'user_1_unread_count' THEN
    UPDATE conversations SET user_1_unread_count = user_1_unread_count + 1 WHERE id = conv_id;
  ELSIF field = 'user_2_unread_count' THEN
    UPDATE conversations SET user_2_unread_count = user_2_unread_count + 1 WHERE id = conv_id;
  END IF;
END;
$$;

-- 3. Submit business documents (bypasses RLS on business_documents table)
-- Called by business owners after uploading files to Storage.
-- Deletes previous docs of the same type (upsert behaviour) then inserts fresh rows,
-- and resets verification_status to 'pending' so the admin sees the new submission.
CREATE OR REPLACE FUNCTION submit_business_documents(
  p_business_id UUID,
  p_docs        TEXT   -- JSON string: [{document_type, file_url}, ...]
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_owner_id UUID;
  v_docs     JSONB;
  v_doc      JSONB;
BEGIN
  -- Verify the calling Supabase auth user owns this business
  SELECT owner_id INTO v_owner_id FROM businesses WHERE id = p_business_id;
  IF v_owner_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Business not found');
  END IF;
  IF v_owner_id IS DISTINCT FROM auth.uid() THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  -- Parse the JSON docs string
  BEGIN
    v_docs := p_docs::JSONB;
  EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'error', 'Invalid documents format');
  END;

  -- Upsert: remove existing rows for each document_type, then re-insert
  FOR v_doc IN SELECT * FROM jsonb_array_elements(v_docs)
  LOOP
    DELETE FROM business_documents
      WHERE business_id = p_business_id
        AND document_type = (v_doc->>'document_type');

    INSERT INTO business_documents (business_id, document_type, file_url)
    VALUES (p_business_id, v_doc->>'document_type', v_doc->>'file_url');
  END LOOP;

  -- Reset to pending so admin is notified of the new submission
  UPDATE businesses
  SET verification_status = 'pending', updated_at = NOW()
  WHERE id = p_business_id;

  RETURN jsonb_build_object('success', true);
END;
$$;

-- 4. Fetch business documents for the admin panel (bypasses RLS)
-- Validates the custom admin token before returning documents.
CREATE OR REPLACE FUNCTION admin_get_business_documents(
  p_admin_token  TEXT,
  p_business_ids UUID[]
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_admin_id UUID;
  v_docs     JSONB;
BEGIN
  -- Extract admin UUID from token: admin_{uuid}_{timestamp}
  BEGIN
    v_admin_id := (regexp_match(p_admin_token, 'admin_([0-9a-f-]{36})_'))[1]::UUID;
  EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'error', 'Invalid admin token format');
  END;

  -- Confirm the admin exists and is active
  IF NOT EXISTS (SELECT 1 FROM admins WHERE id = v_admin_id AND is_active = true) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  -- Fetch all documents for the requested businesses
  SELECT COALESCE(jsonb_agg(to_jsonb(d.*)), '[]'::JSONB)
  INTO v_docs
  FROM business_documents d
  WHERE d.business_id = ANY(p_business_ids);

  RETURN jsonb_build_object('success', true, 'documents', v_docs);
END;
$$;

-- 5. Create admin with hashed password
CREATE OR REPLACE FUNCTION create_admin(
  p_username text,
  p_password text,
  p_role text DEFAULT 'secondary',
  p_permissions jsonb DEFAULT '[]'::jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_id uuid;
BEGIN
  INSERT INTO admins (username, password_hash, admin_role, permissions, is_active)
  VALUES (
    p_username,
    extensions.crypt(p_password, extensions.gen_salt('bf')),
    p_role,
    p_permissions,
    true
  )
  RETURNING id INTO new_id;

  RETURN jsonb_build_object('id', new_id, 'username', p_username, 'admin_role', p_role);
END;
$$;

-- 6-9. Admin login, admin_change_password, admin_push_tokens, save_admin_push_token
-- Moved to 20260601000000_admin_auth_push_fixes.sql (stateless token pattern).

