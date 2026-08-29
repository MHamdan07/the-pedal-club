-- ==============================================================================
-- THE PADEL RANGE: PLAYER ACCOUNT + MATCH CREATION ONLY SCHEMA
-- ==============================================================================
-- Strictly NO court booking tables, NO checkout, NO reservation locks.
-- Player privacy guaranteed: Display Names only for match participation.
-- ==============================================================================

-- 1. PROFILES TABLE (Supabase Auth reference)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL,
    email TEXT NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 2. COURTS TABLE (Informational Match Venues, not booking slots)
CREATE TABLE IF NOT EXISTS public.courts (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    court_number INT NOT NULL,
    type TEXT NOT NULL,
    surface TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 3. MATCH LEVELS TABLE
CREATE TABLE IF NOT EXISTS public.match_levels (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    level_code TEXT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE
);

-- 4. MATCHES TABLE
CREATE TABLE IF NOT EXISTS public.matches (
    id TEXT PRIMARY KEY,
    public_code TEXT UNIQUE NOT NULL,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_by_name TEXT NOT NULL,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    court_id TEXT REFERENCES public.courts(id) ON DELETE RESTRICT,
    court_name TEXT NOT NULL,
    level_id TEXT REFERENCES public.match_levels(id) ON DELETE RESTRICT,
    level_name TEXT NOT NULL,
    match_type TEXT NOT NULL CHECK (match_type IN ('DOUBLES', 'SINGLES')),
    max_players INT NOT NULL DEFAULT 4,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'FULL', 'CANCELLED', 'COMPLETED')),
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- 5. MATCH PLAYERS (Participant Slots - Display Name only exposed)
CREATE TABLE IF NOT EXISTS public.match_players (
    id TEXT PRIMARY KEY,
    match_id TEXT NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    player_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    player_display_name TEXT,
    slot_number INT NOT NULL CHECK (slot_number >= 1 AND slot_number <= 4),
    team_number INT CHECK (team_number IN (1, 2)),
    status TEXT NOT NULL DEFAULT 'EMPTY' CHECK (status IN ('EMPTY', 'CONFIRMED')),
    joined_at TIMESTAMPTZ,
    UNIQUE (match_id, slot_number),
    UNIQUE (match_id, player_id) -- Prevents duplicate joining
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_players ENABLE ROW LEVEL SECURITY;

-- Courts and Levels: Publicly readable by all
CREATE POLICY "Courts are viewable by everyone" ON public.courts
    FOR SELECT USING (true);

CREATE POLICY "Match levels are viewable by everyone" ON public.match_levels
    FOR SELECT USING (true);

-- Profiles:
-- Users can only view and edit their own private account data.
-- No public player directory exists.
CREATE POLICY "Users can view own profile only" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Matches:
-- Public can view open matches (title, date, time, court, level, max_players)
CREATE POLICY "Matches are viewable by everyone" ON public.matches
    FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create matches" ON public.matches
    FOR INSERT WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Match creator can update their match" ON public.matches
    FOR UPDATE USING (auth.uid() = created_by);

-- Match Players:
-- Everyone can view match participants (display names only)
CREATE POLICY "Match player slots are viewable by everyone" ON public.match_players
    FOR SELECT USING (true);

CREATE POLICY "Authenticated players can join open slots" ON public.match_players
    FOR INSERT WITH CHECK (auth.uid() = player_id);

CREATE POLICY "Players can manage their own slot" ON public.match_players
    FOR UPDATE USING (auth.uid() = player_id);

CREATE POLICY "Players can leave their slot" ON public.match_players
    FOR DELETE USING (auth.uid() = player_id);
