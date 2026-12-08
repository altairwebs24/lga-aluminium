CREATE POLICY "Public can read LGA site media"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'lga-aluminium-media');