-- Storage Bucket Setup for CMS
-- Use Supabase Storage for images

insert into storage.buckets (id, name, public)
values ('cms-media', 'cms-media', true)
on conflict (id) do nothing;

-- Allow public access to read files
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'cms-media' );

-- Allow authenticated users (admins) to upload
create policy "Admin Upload"
  on storage.objects for insert
  with check ( bucket_id = 'cms-media' );
