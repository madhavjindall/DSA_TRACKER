-- Supabase Schema Migration script for DSA Tracker (Phase 6 & 7)

-- 1. Enable UUID Extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create User Progress Table
CREATE TABLE IF NOT EXISTS public.user_progress (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    solved_ids TEXT[] DEFAULT '{}',
    starred_ids TEXT[] DEFAULT '{}',
    need_revision_ids TEXT[] DEFAULT '{}',
    hard_problems TEXT[] DEFAULT '{}',
    favorites TEXT[] DEFAULT '{}',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS on user_progress
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_progress
CREATE POLICY "Users can view their own progress" 
ON public.user_progress 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert/update their own progress" 
ON public.user_progress 
FOR ALL 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 3. Create Custom Sheets Table
CREATE TABLE IF NOT EXISTS public.custom_sheets (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    goal TEXT,
    target_company TEXT,
    difficulty TEXT,
    timeframe TEXT,
    problems TEXT[] DEFAULT '{}',
    is_ai_generated BOOLEAN DEFAULT FALSE,
    roadmap JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS on custom_sheets
ALTER TABLE public.custom_sheets ENABLE ROW LEVEL SECURITY;

-- RLS Policies for custom_sheets
CREATE POLICY "Users can view their own custom sheets" 
ON public.custom_sheets 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert/update their own custom sheets" 
ON public.custom_sheets 
FOR ALL 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Add Index for fast query lookups
CREATE INDEX IF NOT EXISTS idx_custom_sheets_user_id ON public.custom_sheets(user_id);

-- 4. Create Canonical Problems Table
CREATE TABLE IF NOT EXISTS public.problems (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    leetcode_id TEXT,
    topic TEXT,
    tags TEXT
);

-- Enable RLS on problems
ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to problems" 
ON public.problems 
FOR SELECT 
USING (true);

-- 5. Create Sheet Problems Mapping Table
CREATE TABLE IF NOT EXISTS public.sheet_problems (
    sheet_id TEXT NOT NULL,
    section_id TEXT NOT NULL,
    problem_id TEXT REFERENCES public.problems(id) ON DELETE CASCADE,
    order_num INTEGER NOT NULL,
    PRIMARY KEY (sheet_id, section_id, problem_id)
);

-- Enable RLS on sheet_problems
ALTER TABLE public.sheet_problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to sheet_problems" 
ON public.sheet_problems 
FOR SELECT 
USING (true);

-- Add Index for lookups
CREATE INDEX IF NOT EXISTS idx_sheet_problems_sheet_id ON public.sheet_problems(sheet_id);

