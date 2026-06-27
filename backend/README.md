# DSA Tracker Full-Stack Backend

This directory contains the Node.js + Express backend server for the DSA Tracker.

## Prerequisites
*   Node.js (v18+ recommended)
*   Supabase Project (for cloud database synchronization and authentication)
*   Gemini API Key (for mentor teaching and sheet generation)

## Installation
From the root of this folder, run:
```bash
npm install
```

## Configuration
Configure your credentials in the `.env` file inside this directory:
```env
PORT=8787
GEMINI_API_KEY=your_gemini_api_key_here
SUPABASE_URL=your_supabase_project_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

## Running the Server
Start the Express server on port 8787:
```bash
npm start
```
Or start in development mode:
```bash
npm run dev
```

## Schema Setup
Execute the queries in `supabase_schema.sql` in your Supabase SQL Editor to provision tables and configure Row Level Security (RLS) policies.
