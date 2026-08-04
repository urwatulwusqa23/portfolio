# Urwa Tul Wusqa — Profile Reference

This document is a structured summary of my background, skills, and projects — intended
as source material for generating a resume/CV, cover letter, or LinkedIn copy. It is not
the app's technical README (this is a React + Vite + Tailwind portfolio site).

## Basics

- **Name:** Urwa Tul Wusqa
- **Title:** Software Engineer · Junior .NET Developer
- **Education:** B.Sc Software Engineering, Punjab University (FCIT), Lahore, Pakistan — Graduated 2026
- **Location:** Lahore, Pakistan
- **Email:** urwatul25@gmail.com
- **GitHub:** https://github.com/urwatulwusqa23
- **LinkedIn:** https://www.linkedin.com/in/urwa-tul-wusqa-725071262
- **Portfolio:** (deployed via Vercel — add live URL once deployed)

## Summary

B.Sc Software Engineering graduate from Punjab University (FCIT), currently working as a
Junior .NET Developer at NKU Technologies, building enterprise full-stack applications
with ASP.NET Core, Entity Framework, and SQL Server. Actively expanding into cloud (AWS,
Azure) and applied AI (PyTorch, computer vision, LLM integration). Outside the day job,
builds full end-to-end side projects — data pipelines, event-driven microservices,
optimization solvers — to go deep on things not yet touched at work. Looking for backend,
data engineering, or cloud/DevOps-adjacent roles.

## Experience

**Junior .NET Developer — NKU Technologies** (Jan 2024 – Present, Lahore, Pakistan)
- Design and implement RESTful APIs in ASP.NET Core with Entity Framework Core
- Build interactive dashboards using Angular, TypeScript, and Chart.js / PrimeNG
- Author and optimize complex SQL Server queries — grouped aggregations, indexed views
- Implement dual-mode CSS theming systems using custom-property architectures
- Participate in code reviews, sprint planning, and production debugging across the full stack
- *Stack: ASP.NET Core, Angular, TypeScript, SQL Server*

**Software Engineering Intern — Nexium** (2023, Lahore, Pakistan)
- Built frontend components and integrated REST APIs in a React-based application
- Delivered sprint tickets while learning production-grade coding standards
- Participated in agile ceremonies and collaborated with senior engineers on code quality
- *Stack: React*

## Leadership & Activities

**President, Event Management Society — Punjab University FCIT** (2025 – 2026)
- Led the university's primary technical events society — a 50+ student community
- Managed end-to-end planning of engineering workshops, hackathons, and industry speaker sessions
- Drove industry partnerships and coordinated guest speaker engagements

**General Secretary, Sports Society — Punjab University FCIT** (2025 – 2026)
- Led the university's primary sports society — a 200+ student community
- Managed end-to-end planning of the university's mini-olympics

Also a competitive debater.

## Skills

- **Languages:** C#, Python, TypeScript, JavaScript, C++
- **Frontend:** React, Angular, HTML5, CSS3, Tailwind
- **Backend & Databases:** ASP.NET Core, FastAPI, Node.js, PostgreSQL, MySQL, SQLite
- **Messaging & Streaming:** Kafka, RabbitMQ
- **Cloud & DevOps:** AWS, Azure, Docker, GitHub Actions, Git
- **AI / ML:** PyTorch, Computer Vision, LLM Integration, Prompt Engineering, RAG

## Projects

1. **SwiftERP** — Modular ERP demonstrating real cross-module transactional consistency
   (Sales→Inventory/Finance, HR→Finance) via shared DbContext transactions, a Redis
   pub/sub notification stream, and a cache-aside dashboard.
   *Clean Architecture, .NET, Redis, CI/CD* — [github.com/urwatulwusqa23/SwiftERP](https://github.com/urwatulwusqa23/SwiftERP) · [Live](https://swifterp-frontend.onrender.com/#/)

2. **Smart Kiryana Assistant** — Multi-tenant grocery store platform for owners,
   customers, and delivery riders: POS checkout with barcode scanning, credit ledger
   (udhaar/khata), live inventory by location, one-tap delivery status updates.
   *.NET 8, React, PostgreSQL, Multi-tenant* — [github.com/urwatulwusqa23/kiryana-store-app](https://github.com/urwatulwusqa23/kiryana-store-app) · [Live](https://kiryanastore.vercel.app/)

3. **Hired — AI Job Tracker** — Self-hosted job application tracker with JWT auth, a
   Kanban board, an AI copilot (Groq/Llama 3.3) that extracts structured data from pasted
   emails, Gmail sync, and CV-vs-job skill gap analysis. 93% test coverage, CI on every push.
   *Python, FastAPI, CI/CD* — [github.com/urwatulwusqa23/job-tracker](https://github.com/urwatulwusqa23/job-tracker) · [Live](https://job-tracker-ai-fga4.onrender.com/login)

4. **CampusMart** — Full-stack campus marketplace (listings, messaging, carts, wishlists,
   ratings, follows) with three separate frontend clients (Blazor WebAssembly, Angular,
   React) against one domain-driven ASP.NET Core + PostgreSQL API.
   *ASP.NET Core, PostgreSQL, Angular, Docker* — [github.com/urwatulwusqa23/campus-mart](https://github.com/urwatulwusqa23/campus-mart)

5. **Hospital Patient Data Pipeline** — Healthcare data engineering platform on synthetic
   patient data: Airflow 7-task daily DAG, DuckDB raw/staging/marts model in dbt, FastAPI
   analytics API, Django admin panel, Plotly dashboards, auto-generated PDF reports.
   *dbt, Airflow, DuckDB, Django* — [github.com/urwatulwusqa23/hospital-pipeline](https://github.com/urwatulwusqa23/hospital-pipeline)

6. **Weather ETL Pipeline** — Async ingestion of daily weather for 8 cities into a
   raw/staging/marts Postgres schema, transformed with dbt (with data-quality tests),
   orchestrated by Airflow, visualized in a live Streamlit dashboard.
   *dbt, Airflow, PostgreSQL, Docker* — [github.com/urwatulwusqa23/weather-elt](https://github.com/urwatulwusqa23/weather-elt)

7. **MarketFlow** — Incremental stock ETL pipeline pulling OHLCV data from Alpha Vantage
   into a Postgres star schema (idempotent upserts), gated by 9 automated data-quality
   checks, visualized in a Streamlit dashboard.
   *Python, PostgreSQL, Streamlit, ETL* — [github.com/urwatulwusqa23/MarketFlow](https://github.com/urwatulwusqa23/MarketFlow)

8. **FitBot** — AI fitness assistant (Final Year Project) combining PyTorch-based
   computer vision with a conversational interface: real-time pose estimation via
   TensorFlow.js MoveNet, an AI chat assistant (Gemini/Groq/OpenAI), BMI image analysis,
   and MediaPipe motion scoring across four independent ML modules.
   *React, ASP.NET Core, TensorFlow.js, AI* — [github.com/urwatulwusqa23/fitbot](https://github.com/urwatulwusqa23/fitbot)

9. **Route Optimizer** — Delivery route optimizer solving the Travelling Salesman
   Problem with Google OR-Tools (Guided Local Search, <5s), using real OSRM drive-time
   matrices (not straight-line distance) and an interactive Leaflet map with draggable pins.
   *Flask, Google OR-Tools, TSP, Leaflet* — [github.com/urwatulwusqa23/route-optimizer](https://github.com/urwatulwusqa23/route-optimizer)

10. **GlowOS — Skincare Intelligence Platform** — Event-driven microservices platform
    with a 3D frontend: RabbitMQ-driven product drop notifications pushed in real time
    over SignalR, plus a scheduled routine-review service. Five independent services
    orchestrated with Docker Compose.
    *Microservices, RabbitMQ, SignalR, 3D Frontend* — [github.com/urwatulwusqa23/skincare-app](https://github.com/urwatulwusqa23/skincare-app)

11. **Reddit Data Pipeline (DuckDB)** — Batch Reddit data engineering: hourly Airflow DAG
    ingesting six tech subreddits, landing in DuckDB, transformed via dbt staging/mart
    models, regenerating a Plotly analytics dashboard.
    *dbt, Airflow, DuckDB, Data Engineering* — [github.com/urwatulwusqa23/reddit-duckdb](https://github.com/urwatulwusqa23/reddit-duckdb)

## Achievements

- **Microsoft AI Skills Fest 2026** — Completed Microsoft's global AI skills challenge (June 2026); Credly badge + exam voucher
- **GitHub Pull Shark ×2** — Consistently opening and merging pull requests that others review
- **GitHub Quickdraw** — Closing issues and PRs within minutes of opening
- **Event Management Society President** — Led a 200+ student community across two academic semesters
- **Final Year Project — FitBot** — AI fitness assistant with four integrated ML modules; presented to faculty panel

## Interests

Competitive debating · Event management & community building · Sports & mini-olympics organizing · Applied AI experiments · Cloud & DevOps tinkering

---

### About this repo (technical)

This is the source code for my personal portfolio site: React 19 + Vite + Tailwind CSS v4,
deployed on Vercel. Content lives in `src/data/content.js` and `src/data/projects.js` —
edit those to update anything on the live site.
