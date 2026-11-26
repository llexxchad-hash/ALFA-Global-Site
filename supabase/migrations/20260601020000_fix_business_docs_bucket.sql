-- 1. Make business-documents bucket public so the stored public URLs work
UPDATE storage.buckets SET public = true WHERE id = 'business-documents';

-- 2. Drop the broken owner-read policy (compares auth.uid() to business UUID folder,
--    they can never match since the folder is the business id, not the user id)
DROP POLICY IF EXISTS "biz_docs_owner_read" ON storage.objects;

-- 3. Correct owner-read: let the authenticated user read files whose folder
--    matches a business they own
CREATE POLICY "biz_docs_owner_read" ON storage.objects
  FOR SELECT
  USING (
    bucket_id = 'business-documents'
    AND EXISTS (
      SELECT 1 FROM public.businesses
      WHERE id = (storage.foldername(name))[1]::uuid
        AND owner_id = auth.uid()
    )
  );

-- 4. Public read for the bucket (since bucket is now public, storage serves
--    files without RLS for GET requests via the public URL endpoint)
DROP POLICY IF EXISTS "biz_docs_public_read" ON storage.objects;
CREATE POLICY "biz_docs_public_read" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'business-documents');
