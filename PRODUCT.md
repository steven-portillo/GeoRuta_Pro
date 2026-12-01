# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

GeoRuta serves four interconnected roles in a multi-company B2B local distribution ecosystem (anchored in Duitama, Boyacá, Colombia):

- **Administrador (Empresa distribuidora):** Manages their company's catalog, categories, products, stock/inventory, delivery drivers (`proveedores`), incoming orders, live fleet tracking on the map, and payment/sales metrics.
- **Cliente (Tienda local):** Uses a virtual storefront experience to browse products published by multiple distributor companies, add items to cart, pay online via Wompi, track assigned deliveries live on the map, review order history, and leave product reviews.
- **Proveedor (Repartidor / motorizado):** Uses dedicated mobile-friendly web views to inspect assigned orders, see customer delivery locations on the map, toggle live GPS sharing from their phone browser, and update order delivery statuses.
- **SuperAdmin:** Oversees the multi-company platform, managing registered distributor companies and clients.

## Product Purpose

GeoRuta is a multi-company B2B order management, inventory, and real-time GPS delivery logistics platform built both as a practical model for local distributors and stores in Duitama and as a full-stack academic project for **ADSO — SENA**. All core business logic is implemented in the backend. Success means delivering a coherent, end-to-end operational flow where every role can complete its workflow cleanly—from storefront purchase and Wompi payment to driver assignment, live GPS tracking, and confirmed delivery—while demonstrating strong technical rigor.

## Positioning

Unlike fragmented setups that separate e-commerce, inventory, and third-party delivery apps—or rely on paid mapping APIs—GeoRuta unifies multi-company B2B catalog purchasing, distributor dispatch, and live driver GPS tracking in a single web platform built on a 100% open-source mapping stack (Leaflet + OpenStreetMap) and Colombian payment processing (Wompi).

## Operating Context

- **Language & locale:** Spanish (`es`), Colombia (COP currency via Wompi), geographically contextualized in Duitama, Boyacá.
- **End-to-end operational flow:** Store (`Cliente`) browses multi-distributor catalog and places an order → pays via Wompi checkout (verified by signed backend webhook) → Distributor (`Administrador`) reviews/assigns order to an available driver → Driver (`Proveedor`) activates live GPS from a mobile browser and views delivery destination on the map → Customer and Admin monitor delivery in real time → Driver confirms delivery, stock updates, and Customer can submit a product review.
- **Devices:** Desktop/laptop browsers primarily for `SuperAdmin` and `Administrador` dashboards; desktop and mobile web for `Cliente`; mobile web browser (using Geolocation API) for `Proveedor` in the field.

## Capabilities and Constraints

- **Implemented architecture:** Astro SSR frontend (`FRONT/`, Node standalone adapter, Bootstrap 5, Leaflet) communicating via BFF/API routes and WebSockets with a Deno + Oak + MySQL/MariaDB backend (`BACK/`).
- **Durable technical constraints:**
  - Mapping and geolocation must stay on the 100% open-source stack (**Leaflet + OpenStreetMap** + browser Geolocation API + WebSockets).
  - Online payments must use **Wompi** (COP / Colombia) with backend-verified integrity signatures and webhooks; never trust client-supplied amounts or references.
  - Authentication uses role-based JWT (`SuperAdmin`, `Admin`, `Cliente`, `Proveedor`), Google OAuth, and 3-step 6-digit email password recovery.
- **Multi-company boundaries:** Customers can browse products across different distributor companies; each distributor administrator manages only their own catalog, inventory, orders, and assigned drivers.
- **View modification boundary:** When working on existing views, changes must be limited to visual design (visual HTML, CSS, and copy). Do not modify application logic, `fetch` calls, Astro frontmatter, or element `id`/`name` attributes.

## Brand Commitments

- **Name:** `GeoRuta` (preserve consistently).
- **Language:** Spanish throughout UI and copy.
- **Logo:** Keep the existing brand logo at `FRONT/public/Imagenes/GeoRuta_Logo.png`.
- **Attribution & local context:** Preserve the **Proyecto académico ADSO — SENA** attribution and the **Duitama** geographic context.

## Evidence on Hand

- **Verified assets in repository:**
  - Brand logo: `FRONT/public/Imagenes/GeoRuta_Logo.png`
  - Map pins: `FRONT/public/pins/repartidor.png`, `FRONT/public/pins/tienda.png`
  - Favicons: `FRONT/public/favicon.svg`, `FRONT/public/favicon.ico`
  - Working full-stack application logic across all four roles, Wompi sandbox checkout/webhook flow, WebSocket live tracking, and MySQL schema.
- **Absences (do not fabricate):**
  - No verified production customer counts, revenue metrics, testimonials, or case studies exist.
  - Placeholder numbers currently in the landing page mockup (e.g., "35 Empresas Asociadas", "+12% en el último mes", "2,340 unidades en almacén", sample store orders) are demo data only and may be omitted or replaced rather than treated as real proof.

## Product Principles

1. **One continuous flow across all four roles:** Catalog, payment, dispatch, and live GPS tracking are parts of one chain—changes in one role's surface must preserve clarity and handoff to the next.
2. **Real operational clarity over invented marketing proof:** Show the actual capabilities and live map/order workflows honestly; never fabricate customers, metrics, or testimonials.
3. **Field-ready mobile web for drivers:** `Proveedor` workflows run in a mobile browser during real deliveries, so GPS activation, destination viewing, and status updates must stay fast and low-friction.
4. **Open-source mapping and local payment integrity:** Keep Leaflet + OpenStreetMap and backend-verified Wompi checkout as first-class constraints across all future product decisions.
