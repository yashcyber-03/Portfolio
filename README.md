# YASH® Digital: Portfolio

React + Vite + TypeScript + Tailwind + Framer Motion + Firebase Firestore.

## Run locally
```
npm install
cp .env.example .env     # fill in Firebase values
npm run dev
npm run build            # production build
```

## Replace your details
- `src/data/site.ts`: email, WhatsApp, Instagram, LinkedIn, GitHub, projects (live/details URLs), services, stack. Empty project URLs send visitors to the contact form.
- Portrait: add `public/portrait.jpg`, then swap the placeholder block in `src/components/About.tsx` for an `<img>`.
- Project screenshots: add images to `public/projects/` and replace `<Mockup />` in `src/components/Work.tsx` with `<img loading="lazy" ... />`.
- SEO: replace `YOUR-DOMAIN` in `public/robots.txt` and `public/sitemap.xml`; add `public/og-image.png` (1200x630).

## Firebase (contact form)
1. console.firebase.google.com > Add project > Build > Firestore Database > Create (production mode).
2. Project settings > Your apps > Web (`</>`) > copy the config into `.env` as the `VITE_FIREBASE_*` values.
3. Firestore > Rules, publish (anyone can submit, nobody can read from the browser):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /enquiries/{id} {
      allow create: if request.resource.data.keys().hasOnly(['name','email','projectType','budget','message','createdAt'])
        && request.resource.data.name is string && request.resource.data.name.size() < 120
        && request.resource.data.email is string && request.resource.data.email.size() < 200
        && request.resource.data.message is string && request.resource.data.message.size() < 3000;
      allow read, update, delete: if false;
    }
  }
}
```
Read enquiries in the Firebase console. Note: Firebase web config values are public identifiers by design; the rules above are what protect your data.

## Deploy to Vercel
1. Push to GitHub. 2. vercel.com > Add New > Project > import the repo (Vite is auto-detected).
3. Settings > Environment Variables: add every `VITE_FIREBASE_*` from `.env`. 4. Deploy.
