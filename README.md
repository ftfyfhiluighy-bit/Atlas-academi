# Atlas Académie – Site de centre de formation

## Lancer
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # version de production (dossier dist/)

## Personnaliser
- Nom, téléphone, WhatsApp, e-mail, adresse : `src/data.js`
- Formations, témoignages, statistiques : `src/data.js`

## Supabase (optionnel)
1. Créez un projet sur supabase.com, exécutez `supabase.sql` dans l'éditeur SQL.
2. Copiez `.env.example` en `.env` et renseignez URL + clé anon.
Sans Supabase, les inscriptions sont stockées dans le localStorage (mode démo).
