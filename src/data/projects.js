// `media` can be a single { type, src } object, an array of them (renders as
// a small gallery with dot navigation), or null (shows an animated,
// project-themed "Real preview coming soon" badge instead of a broken box —
// pick `icon` from: chart, pulse, kanban, route, glow, data).
// Drop files into the matching folder under portfolio/public/projects/<slug>/
// using the exact filename referenced below and it appears automatically —
// no code changes needed.
//
// Projects with a `live` link are kept at the top; the rest follow below.

export const projects = [
  // --- has a live link ---
  {
    title: "SwiftERP",
    tags: ["Clean Architecture", ".NET", "Redis", "CI/CD"],
    description:
      "A modular ERP built to prove I could handle the part most CRUD side-projects skip: real transactional consistency across modules. Posting a sale has to decrement stock and post a finance ledger entry in the same transaction, or the books don't balance — I implemented that pattern across Sales→Inventory/Finance and again for HR→Finance using shared DbContext transactions, then closed the loop with a Redis pub/sub notification stream and a cache-aside dashboard invalidated by those same domain events.",
    github: "https://github.com/urwatulwusqa23/SwiftERP",
    live: "https://swifterp-frontend.onrender.com/#/",
    media: [
      { type: "image", src: "/projects/swifterp/cover-1.jpg" },
      { type: "image", src: "/projects/swifterp/cover-2.jpg" },
    ],
  },
  {
    title: "Smart Kiryana Assistant",
    tags: [".NET 8", "React", "PostgreSQL", "Multi-tenant"],
    description:
      "A multi-tenant grocery store platform serving three kinds of users from one system — shop owners, customers, and delivery riders. Owners get POS checkout with barcode scanning, low-stock alerts, a customer credit ledger (udhaar/khata), and a real-time revenue dashboard; customers browse live inventory by nearby store and check out without an account; riders claim deliveries and update status in one tap. Multi-tenancy is enforced with PostgreSQL global StoreId query filters, on top of a Clean Architecture backend (Domain/Application/Infrastructure/API) with JWT auth and per-endpoint rate limiting.",
    github: "https://github.com/urwatulwusqa23/kiryana-store-app",
    live: "https://kiryanastore.vercel.app/",
    media: [
      { type: "image", src: "/projects/kiryana-store/cover-1.png" },
      { type: "image", src: "/projects/kiryana-store/cover-2.png" },
    ],
  },
  {
    title: "Hired — AI Job Tracker",
    tags: ["Python", "FastAPI", "CI/CD", "93% coverage"],
    description:
      "A self-hosted job application tracker I built for myself, then kept extending: JWT auth, a Kanban board, and an AI copilot (Groq / Llama 3.3) that turns a pasted email into structured application data. It syncs with Gmail to auto-add applications and auto-mark rejections, and compares my CV against a job description to surface skill gaps and interview prep. FastAPI + SQLAlchemy + Alembic backend, 93% test coverage, CI on every push, one Docker command to run.",
    github: "https://github.com/urwatulwusqa23/job-tracker",
    live: "https://job-tracker-ai-fga4.onrender.com/login",
    media: [
      { type: "image", src: "/projects/job-tracker/cover-1.png" },
      { type: "image", src: "/projects/job-tracker/cover-2.png" },
    ],
    icon: "kanban",
  },

  // --- awaiting live links ---
  {
    title: "CampusMart",
    tags: ["ASP.NET Core", "PostgreSQL", "Angular", "Docker"],
    description:
      "A full-stack campus marketplace for buying, selling, and messaging around listings — carts, wishlists, ratings, follows, and notifications, all backed by one ASP.NET Core + PostgreSQL API. I built three separate frontends against that same backend (Blazor WebAssembly, Angular, and React) as an exercise in keeping a domain-driven API layer genuinely framework-agnostic, with Domain/Application/Infrastructure/Server separation and Docker Compose for one-command local setup.",
    github: "https://github.com/urwatulwusqa23/campus-mart",
    live: null,
    media: [
      { type: "image", src: "/projects/campus-mart/cover-1.png" },
      { type: "image", src: "/projects/campus-mart/cover-2.png" },
    ],
  },
  {
    title: "Hospital Patient Data Pipeline",
    tags: ["dbt", "Airflow", "DuckDB", "Django"],
    description:
      "A healthcare data engineering platform built entirely on synthetic patient data — 500 generated patients producing roughly 2,000 diagnoses and 1,500 admissions a day. Airflow runs a 7-task daily DAG through a DuckDB raw/staging/marts model in dbt, validated by dbt tests; results surface through a FastAPI analytics API, a Django admin panel that logs every DAG run's row counts and duration, Plotly dashboards, and auto-generated PDF reports — fully reproducible with seeded data and one Docker Compose command.",
    github: "https://github.com/urwatulwusqa23/hospital-pipeline",
    live: null,
    media: [
      { type: "image", src: "/projects/hospital-pipeline/cover-1.jpg" },
      { type: "image", src: "/projects/hospital-pipeline/cover-2.jpg" },
    ],
  },
  {
    title: "Weather ETL Pipeline",
    tags: ["dbt", "Airflow", "PostgreSQL", "Docker"],
    description:
      "An end-to-end pipeline that ingests daily weather for eight cities asynchronously and pushes it through a proper raw/staging/marts Postgres schema. dbt handles the transformation layer with data-quality tests (like temperature range sanity checks), Airflow orchestrates the daily DAG, and a Streamlit dashboard shows live pipeline status alongside the weather charts — the whole stack runs in Docker Compose.",
    github: "https://github.com/urwatulwusqa23/weather-elt",
    live: null,
    media: [
      { type: "image", src: "/projects/weather-etl/cover-1.jpg" },
      { type: "image", src: "/projects/weather-etl/cover-2.jpg" },
    ],
  },
  {
    title: "MarketFlow",
    tags: ["Python", "PostgreSQL", "Streamlit", "ETL"],
    description:
      "An incremental stock ETL pipeline I built to go deep on the extract-transform-load pattern properly instead of writing a toy script. It pulls OHLCV data from Alpha Vantage, filters to only new rows, and upserts idempotently into a Postgres star schema (dim_company, dim_date, fact_stock_prices) — reruns never create duplicates. Nine automated data-quality checks (nulls, staleness, negative prices, duplicate keys) gate the pipeline before a Streamlit dashboard renders price history, returns, and moving averages.",
    github: "https://github.com/urwatulwusqa23/MarketFlow",
    live: null,
    media: [
      { type: "image", src: "/projects/marketflow/cover-1.png" },
      { type: "image", src: "/projects/marketflow/cover-2.png" },
    ],
  },
  {
    title: "FitBot",
    tags: ["React", "ASP.NET Core", "TensorFlow.js", "AI"],
    description:
      "A health and fitness platform pairing an ASP.NET Core backend with a React frontend doing real machine learning in the browser. TensorFlow.js MoveNet compares your exercise form against a reference video for pose feedback, an AI chat assistant (Gemini/Groq/OpenAI, whichever key is available) answers fitness questions with persistent session memory, and a Flask/FastAPI microservice layer handles BMI image analysis and MediaPipe motion scoring — with JWT + Google OAuth and a YouTube Data API integration keeping the workout catalog current automatically.",
    github: "https://github.com/urwatulwusqa23/fitbot",
    live: null,
    media: null,
    icon: "pulse",
  },
  {
    title: "Route Optimizer",
    tags: ["Flask", "Google OR-Tools", "TSP", "Leaflet"],
    description:
      "A route optimizer for the classic delivery-stop problem: given up to 25 stops, find the shortest real-world route, not a straight-line approximation. I used Google OR-Tools' Guided Local Search to solve the TSP in under 5 seconds, OSRM for actual driving times, and a Leaflet map where you can drag stops and watch the optimized route redraw with a leg-by-leg time breakdown.",
    github: "https://github.com/urwatulwusqa23/route-optimizer",
    live: null,
    media: { type: "image", src: "/projects/route-optimizer/cover.png" },
    icon: "route",
  },
  {
    title: "GlowOS — Skincare Intelligence Platform",
    tags: ["Microservices", "RabbitMQ", "SignalR", "3D Frontend"],
    description:
      "An event-driven microservices platform with a 3D frontend, built to practice designing services that talk through events instead of direct calls. A product drop publishes a ProductDropped event over RabbitMQ, which a notification service consumes and pushes to the browser in real time over SignalR; a scheduled review service does the same 30 days after a routine is logged. Five independent services — routines, drops, notifications, reviews, frontend — run together via Docker Compose.",
    github: "https://github.com/urwatulwusqa23/skincare-app",
    live: null,
    media: { type: "image", src: "/projects/skincare-app/cover.png" },
    icon: "glow",
  },
  {
    title: "Reddit Data Pipeline (DuckDB)",
    tags: ["dbt", "Airflow", "DuckDB", "Data Engineering"],
    description:
      "A batch-oriented take on Reddit data engineering: an hourly Airflow DAG ingests posts from six tech subreddits asynchronously, lands them in DuckDB, and runs them through dbt staging and mart models for deduplication and ranking. The DAG chains ingestion validation, dbt runs, and data-quality assertions before regenerating a Plotly dashboard of subreddit volume, score trends, and hourly activity — all inside Docker Compose.",
    github: "https://github.com/urwatulwusqa23/reddit-duckdb",
    live: null,
    media: { type: "image", src: "/projects/reddit-duckdb/cover.png" },
    icon: "data",
  },
];
