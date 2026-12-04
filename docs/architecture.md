# Architecture and demonstration boundaries

React and TypeScript run in a Vite static build over HTTPS. React Router manages hash routes, which preserve deep links on static hosts. CSS uses local fonts and responsive layouts. Generated photography is optimized as WebP, and the sample tribute film is a silent MP4. No server-side credentials, analytics, registration or payment services are used.

- `src/data.ts` holds the fictional records and product catalog.
- `src/state.tsx` manages versioned browser-local records, checkout, tributes and saved items.
- `src/revenue.ts` is a pure projection model.
- Page modules are loaded as needed. QR generation runs on-device.
- Public sample profiles share across devices. Locally published memorials, tributes, orders, candles, pledges and preferences are stored only on this device and origin.
- Real places are used only for city context. Cemetery names, street addresses and plot records are fictional. The schematic map shows a sample layout, and OpenStreetMap links use city-vicinity coordinates.
- The 25 demo profiles each use a generated portrait. Families can use a monogram for browser-local memorials. Gallery imagery is illustrative. The sample film is attached to Samuel's memorial.
- Scheduling is stored as demo order metadata. Delivery, reminders, service dispatch, donation processing, refund automation, multi-device synchronization, and custom video upload require a production backend.
- Browser checks cover functional flows and a targeted automated accessibility scan. A formal accessibility audit, cross-engine device audit, and security authorization are outside this demonstration.

## Production proposal

Keep the static CDN frontend and introduce managed identity for family owners, contributors and vendors. Place authenticated serverless APIs over PostgreSQL for memorials, access grants, products, consent receipts, orders and service jobs. Use object storage and a CDN for media with scoped direct uploads, image/video processing and moderation queues.

Assign memorials durable IDs behind a controlled redirect service so existing engraved plaques can survive URL changes. Store plot locations with verified sources, timestamps and confidence. Use geospatial indexes where cemetery data quality supports it. Add auditable data exports, tombstones, multi-region backups, recovery exercises and a funded preservation reserve before selling long-term plans.

Integrate a hosted payments provider when order fulfillment is ready. Process webhooks idempotently, reconcile payouts and handle exceptions in an operator dashboard. Schedule notifications and recurring jobs in a managed queue, with retries, observability and manual intervention. Avoid recording sensitive tribute or media content in application logs.
