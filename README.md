# Soul Print — Custom Photo & Gift Printing Homepage

Standalone, mobile-first, single-route static homepage for **Soul Print**, built with Next.js App Router (`output: 'export'`), TypeScript (`strict: true`), Tailwind CSS v4, Framer Motion, and React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`).

## Install & Run

```bash
npm install
npm run dev       # Local development server at http://localhost:3000
npm run typecheck # Strict TypeScript check (tsc --noEmit)
npm run lint      # ESLint check
npm run build     # Static export into ./out
```

## Editing Brand Copy, Address & Links (`data/site.ts`)

All editable copy, studio address, store hours, shipping windows, navigation items, and app store links live in [data/site.ts](data/site.ts). Edit `SITE_CONFIG` in one place to update the entire site and policy modals.

## Adding or Updating Categories & Materials

- **Catalog categories**: Edit `CATEGORIES` in [data/categories.ts](data/categories.ts) (each item defines `id`, `name`, `tagline`, `description`, `finishes`, `materialSpecs`, `printMethod`, `sizeOptions`, `modelConfig`, `accentColor`, and `badges`).
- **Material physics & specs**: Edit `MATERIAL_PROFILES` in [data/materials.ts](data/materials.ts).
- **Phone models**: Update `PHONE_BRAND_GROUPS` in [data/phoneModels.ts](data/phoneModels.ts) to match your Rayakottai studio's live mould inventory.
- **Compliance policies**: Review and finalize draft text in [data/policies.ts](data/policies.ts) with a legal professional before publishing.

## Dropping in Blender `.glb` 3D Models

By default, every product renders a custom parametric 3D model from [components/three/ProceduralProducts.tsx](components/three/ProceduralProducts.tsx). To replace any category with a Blender asset:

1. Export a `.glb` file following the conventions in [public/models/README.md](public/models/README.md) (notably naming printable meshes `PRINT_SURFACE` and finish-swappable shells `BODY`).
2. Save it to `public/models/<category-id>.glb` (matching `modelConfig.glbPath` in `data/categories.ts`).
3. [hooks/useGLBModel.ts](hooks/useGLBModel.ts) automatically detects the `.glb` at runtime and seamlessly falls back to the procedural model when absent.

## Static Site Deployment

`next.config.ts` sets `output: "export"` and `images: { unoptimized: true }`. Running `npm run build` outputs a self-contained static bundle in `./out`:

- **Cloudflare Pages / Netlify / Vercel**: Set build command to `npm run build` and publish directory to `out`.
- **Nginx / S3 / GitHub Pages**: Upload the contents of `./out` directly. No Node.js server or database is required.

## Launch Placeholders to Fill In

Search for `[[` across `data/` before launch and replace every token:

| Placeholder | Where Used | Description |
| --- | --- | --- |
| `[[SUPPORT_PHONE]]` | `data/site.ts` | Studio / WhatsApp support number |
| `[[SUPPORT_EMAIL]]` | `data/site.ts` | Customer & grievance support email |
| `[[STORE_HOURS]]` | `data/site.ts` | Rayakottai Road studio opening hours |
| `[[LEGAL_ENTITY_NAME]]` | `data/site.ts` | Registered business / proprietor name |
| `[[GSTIN_IF_APPLICABLE]]` | `data/site.ts` | GST registration number (or N/A) |
| `[[PLAY_STORE_URL]]` | `data/site.ts` | Live Google Play Store app URL |
| `[[APP_STORE_URL]]` | `data/site.ts` | Live Apple App Store app URL |
| `[[GRIEVANCE_OFFICER_NAME]]` | `data/site.ts` | DPDP / e-commerce grievance officer |
| `[[LOCAL_PICKUP_READY_WINDOW]]` | `data/site.ts` | Ready-for-pickup turnaround estimate |
| `[[DISPATCH_TIMEFRAME]]` | `data/site.ts` | Studio printing & dispatch window |
| `[[TAMIL_NADU_DELIVERY_WINDOW]]` | `data/site.ts` | Estimated delivery window within TN |
| `[[PAN_INDIA_DELIVERY_WINDOW]]` | `data/site.ts` | Estimated Pan-India courier window |
| `[[POLICY_LAST_UPDATED]]` | `data/policies.ts` | Effective revision date for policies |
| `[[PHOTO_RETENTION_DAYS]]` | `data/policies.ts` | Retention period for print files |
| `[[DATA_DELETION_TIMELINE]]` | `data/policies.ts` | Turnaround for account deletion requests |
| `[[JURISDICTION_COURT_CITY]]` | `data/policies.ts` | Jurisdiction city (Krishnagiri District) |
| `[[CANCELLATION_WINDOW]]` | `data/policies.ts` | Pre-production cancellation window |
| `[[DAMAGE_REPORT_WINDOW]]` | `data/policies.ts` | Window to report damaged parcels |
| `[[REFUND_TIMELINE]]` | `data/policies.ts` | Refund settlement duration |
| `[[FAILED_PAYMENT_REVERSAL_WINDOW]]` | `data/policies.ts` | NPCI/bank auto-reversal window |

Also confirm every `// TODO: confirm with studio` spec note in `data/categories.ts` and `data/materials.ts`, and verify `data/phoneModels.ts` against studio mould stock.
