# La Diaspora Chuchote

Média de veille et d'information pour les diasporas africaines francophones d'Europe et du Canada.
_Le média qui vous parle et parle de vous._

## Stack

- **Next.js 14** (App Router, RSC, ISR)
- **Tailwind CSS** — design system dérivé du logo (encre `#152731`, rouge signal `#E9331C`)
- **next/font** — Source Serif 4 (titres + corps), Archivo (interface)
- **Neon / Postgres** — régie publicitaire, candidatures
- **Stripe** (mode test) — paiement des espaces publicitaires
- **Vercel Blob** — stockage des visuels
- **Resend** — e-mails et newsletter
- Déploiement **Vercel**

## Développement

```bash
npm install
npm run dev
```

Le site fonctionne **sans aucune variable d'environnement** (mode dégradé) : les
formulaires enregistrent/journalisent, la régie affiche des publicités « maison ».

## Contenu / veille

`app/lib/content.js` contient la veille : des synthèses rédigées par la rédaction,
chacune avec un tableau `sources` (nom + URL) affiché en fin d'article. À terme,
remplacer par un CMS.

## Régie publicitaire — tunnel automatisé

`/regie` → choix emplacement / durée → devis en direct → paiement Stripe →
`/regie/merci` (dépôt du visuel) → validation dans `/admin` → statut « programmée »
+ facture générée (`/facture/[id]`).

Emplacements et grille : `app/lib/ads.js`.

### Mise en service (checklist Vercel)

1. **Base** : Vercel → Storage → créer une base Neon/Postgres, la lier au projet
   (renseigne `DATABASE_URL`). Puis, connecté à `/admin`, cliquer « Initialiser la base »
   (ou `POST /api/admin/init-db`).
2. **Admin** : définir `ADMIN_USER` / `ADMIN_PASS` (protège `/admin` et `/api/admin`).
3. **Stripe** (test) : `STRIPE_SECRET_KEY` (clé `sk_test_…`). Créer un webhook vers
   `https://<domaine>/api/stripe/webhook` sur l'événement `checkout.session.completed`,
   copier le secret dans `STRIPE_WEBHOOK_SECRET`.
4. **Visuels** : Vercel → Storage → Blob → `BLOB_READ_WRITE_TOKEN`.
5. **E-mails** : `RESEND_API_KEY`, `RESEND_FROM`, `REDACTION_EMAIL`, `RESEND_AUDIENCE_ID`.

Tant qu'une brique n'est pas configurée, la fonctionnalité correspondante bascule
proprement en mode manuel (demande enregistrée / journalisée).

## Recrutement

`/rejoindre` — appel aux JRI, journalistes, photographes, preneurs de son.
Formulaire → `jri_applications` (base) et/ou e-mail (Resend).
