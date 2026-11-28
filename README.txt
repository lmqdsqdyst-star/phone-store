PHONE STORE — SETUP

IMPORTANT
- This package is a ready-to-configure store template. It does not automatically change your existing Netlify site.
- Do not share passwords or Supabase service_role keys.
- The public anon key belongs in config.js; never put a service_role key in browser code.

1) Create a free Supabase project at https://supabase.com
2) In Project Settings > API, copy Project URL and anon/public key.
3) Open config.js and replace:
   SUPABASE_URL
   SUPABASE_ANON_KEY
   WHATSAPP_NUMBER (212 then your business number, without leading 0)
4) In Supabase > SQL Editor, run all of supabase.sql.
5) In Supabase > Authentication > Users, create the admin user with an email and a strong password.
6) Copy that user's UUID. In SQL Editor run:
   insert into public.profiles (id,is_admin)
   values ('YOUR-ADMIN-UUID', true)
   on conflict (id) do update set is_admin = true;
7) Deploy the whole folder to Netlify (not just index.html): drag the folder or ZIP into Netlify Drop.
8) Visit your site. Open /admin.html and sign in using the admin user you created.
9) Add products by filling the form. For product images, use a publicly accessible image URL for now.

SECURITY
- Admin access is checked against the profiles table and enforced by Row Level Security policies.
- Never set is_admin from the public website.
- Keep admin password private. If possible, use an adult-managed business email/account.
- Public visitors can read active products; only admins can insert/update/delete products.
- This starter stores product image URLs, not image uploads. A private Storage upload workflow can be added after the database is configured.

CUSTOMIZE
- Change colors and layout in style.css.
- Edit the hero text in index.html.
- The site supports Arabic/French toggle.
