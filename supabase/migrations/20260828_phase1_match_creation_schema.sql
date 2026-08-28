-- THE PADEL RANGE — OFFICIAL DATABASE SCHEMA & RLS POLICIES (PHASE 1)
-- Target: PostgreSQL / Supabase
-- Core Architecture: Match Creation + Player Joining + Verified Results + Ratings/Levels + Monthly Loyalty + Ladder

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
CREATE TYPE user_role_type AS ENUM ('PLAYER', 'COACH', 'STAFF', 'ADMIN', 'SUPER_ADMIN');
CREATE TYPE match_status_type AS ENUM (
    'OPEN', 
    'FULL', 
    'IN_PROGRESS', 
    'AWAITING_RESULT', 
    'RESULT_SUBMITTED', 
    'PENDING_CONFIRMATION', 
    'CONFIRMED', 
    'DISPUTED', 
    'CANCELLED', 
    'COMPLETED'
);
CREATE TYPE court_status_type AS ENUM ('ACTIVE', 'INACTIVE', 'MAINTENANCE', 'HIDDEN');
CREATE TYPE match_type_enum AS ENUM ('DOUBLES', 'SINGLES', 'FRIENDLY', 'COMPETITIVE', 'LADDER_CHALLENGE');
CREATE TYPE loyalty_reward_type AS ENUM ('FREE_HOUR', 'PERCENT_DISCOUNT', 'FIXED_DISCOUNT', 'VOUCHER', 'CUSTOM');

-- 3. PROFILES & PLAYERS
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT,
    avatar_url TEXT,
    role user_role_type DEFAULT 'PLAYER',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE player_levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    short_name TEXT,
    min_rating NUMERIC(6, 1) NOT NULL DEFAULT 0.0,
    max_rating NUMERIC(6, 1) NOT NULL DEFAULT 9999.0,
    description TEXT,
    badge_color TEXT DEFAULT '#CDFF04',
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    username TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    display_name TEXT,
    email TEXT,
    phone TEXT,
    avatar TEXT,
    level_id UUID REFERENCES player_levels(id),
    rating NUMERIC(6, 1) DEFAULT 1200.0,
    previous_rating NUMERIC(6, 1) DEFAULT 1200.0,
    rank INTEGER DEFAULT 999,
    best_rank INTEGER DEFAULT 999,
    matches_played INTEGER DEFAULT 0,
    wins INTEGER DEFAULT 0,
    losses INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    trend INTEGER DEFAULT 0,
    recent_form TEXT[] DEFAULT ARRAY['W', 'W'],
    preferred_side TEXT DEFAULT 'Right',
    handedness TEXT DEFAULT 'Right',
    racket TEXT,
    bio TEXT,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE player_ratings_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    match_id UUID,
    rating_before NUMERIC(6, 1) NOT NULL,
    rating_after NUMERIC(6, 1) NOT NULL,
    change_amount NUMERIC(6, 1) NOT NULL,
    reason TEXT NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. COURTS (Locations & entities for matches - NO BOOKINGS)
CREATE TABLE courts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    number INTEGER UNIQUE NOT NULL,
    name TEXT NOT NULL,
    court_type TEXT DEFAULT 'Panoramic Championship',
    surface TEXT DEFAULT 'Mondo Supercourt XN',
    lighting TEXT DEFAULT 'LED Pro 1000 Lux',
    features TEXT[] DEFAULT ARRAY['Floodlights', 'Professional turf', 'Spectator seating'],
    description TEXT,
    image_url TEXT,
    sort_order INTEGER DEFAULT 0,
    status court_status_type DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. MATCHES & SLOTS
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    public_code TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    match_type match_type_enum DEFAULT 'DOUBLES',
    match_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    court_id UUID NOT NULL REFERENCES courts(id),
    level_id UUID REFERENCES player_levels(id),
    created_by UUID REFERENCES players(id) ON DELETE SET NULL,
    max_players INTEGER NOT NULL DEFAULT 4,
    visibility TEXT DEFAULT 'PUBLIC',
    status match_status_type DEFAULT 'OPEN',
    description TEXT,
    special_notes TEXT,
    share_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE match_players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    slot_number INTEGER NOT NULL,
    team TEXT DEFAULT 'A', -- 'A' or 'B'
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status TEXT DEFAULT 'CONFIRMED',
    UNIQUE(match_id, player_id),
    UNIQUE(match_id, slot_number)
);

-- 6. MATCH RESULTS & CONFIRMATIONS
CREATE TABLE match_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID UNIQUE NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    submitted_by UUID NOT NULL REFERENCES players(id),
    winner_team TEXT NOT NULL, -- 'TEAM_A' or 'TEAM_B'
    status TEXT DEFAULT 'PENDING_CONFIRMATION', -- 'PENDING_CONFIRMATION', 'CONFIRMED', 'DISPUTED'
    notes TEXT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    confirmed_at TIMESTAMP WITH TIME ZONE,
    confirmed_by UUID REFERENCES players(id)
);

CREATE TABLE match_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_result_id UUID NOT NULL REFERENCES match_results(id) ON DELETE CASCADE,
    set_number INTEGER NOT NULL,
    team_a_score INTEGER NOT NULL,
    team_b_score INTEGER NOT NULL,
    tiebreak_a_score INTEGER,
    tiebreak_b_score INTEGER
);

-- 7. LADDER SEASONS & STANDINGS
CREATE TABLE ladder_seasons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    rules JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE ladder_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    season_id UUID NOT NULL REFERENCES ladder_seasons(id) ON DELETE CASCADE,
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    rank INTEGER NOT NULL DEFAULT 999,
    previous_rank INTEGER NOT NULL DEFAULT 999,
    points INTEGER NOT NULL DEFAULT 0,
    matches_played INTEGER NOT NULL DEFAULT 0,
    wins INTEGER NOT NULL DEFAULT 0,
    losses INTEGER NOT NULL DEFAULT 0,
    trend INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(season_id, player_id)
);

-- 8. MONTHLY LOYALTY PROGRAM
CREATE TABLE loyalty_programs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL DEFAULT 'The Padel Range Loyalty Program',
    subtitle TEXT DEFAULT 'Play More. Earn More.',
    description TEXT DEFAULT 'Play verified matches every month and unlock free court hours and club rewards.',
    cycle_type TEXT DEFAULT 'MONTHLY',
    is_active BOOLEAN DEFAULT TRUE,
    button_text TEXT DEFAULT 'VIEW MY LOYALTY',
    button_url TEXT DEFAULT '/dashboard/loyalty',
    custom_card_styles JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE loyalty_tiers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    program_id UUID NOT NULL REFERENCES loyalty_programs(id) ON DELETE CASCADE,
    games_required INTEGER NOT NULL,
    title TEXT NOT NULL,
    reward_summary TEXT NOT NULL,
    badge_icon TEXT DEFAULT 'Trophy',
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE loyalty_rewards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tier_id UUID NOT NULL REFERENCES loyalty_tiers(id) ON DELETE CASCADE,
    reward_type loyalty_reward_type DEFAULT 'FREE_HOUR',
    title TEXT NOT NULL,
    description TEXT,
    value_text TEXT,
    voucher_code_prefix TEXT,
    status TEXT DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE player_loyalty_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    period_key TEXT NOT NULL, -- e.g. "2026-08"
    games_count INTEGER NOT NULL DEFAULT 0,
    last_game_recorded_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(player_id, period_key)
);

CREATE TABLE player_loyalty_claims (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    tier_id UUID NOT NULL REFERENCES loyalty_tiers(id) ON DELETE CASCADE,
    period_key TEXT NOT NULL,
    claimed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    claimed_by_admin UUID REFERENCES profiles(id),
    status TEXT DEFAULT 'CLAIMED', -- 'CLAIMED', 'REDEEMED'
    UNIQUE(player_id, tier_id, period_key)
);

-- 9. MATCH SHARING TEMPLATES (CMS)
CREATE TABLE match_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    template_content TEXT NOT NULL,
    is_default BOOLEAN DEFAULT TRUE,
    available_variables TEXT[] DEFAULT ARRAY[
        '{club_name}', '{match_title}', '{date}', '{start_time}', '{end_time}', 
        '{court}', '{level}', '{match_type}', '{players}', '{player_count}', 
        '{max_players}', '{join_url}'
    ],
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. COACHES, EVENTS & SHOP
CREATE TABLE coaches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    role TEXT NOT NULL,
    bio TEXT,
    image_url TEXT,
    experience_years INTEGER DEFAULT 5,
    price_per_session NUMERIC(10, 2) DEFAULT 5000.00,
    rating NUMERIC(2, 1) DEFAULT 5.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    division TEXT DEFAULT 'OPEN',
    event_date TIMESTAMP WITH TIME ZONE NOT NULL,
    entry_fee NUMERIC(10, 2) DEFAULT 0,
    max_teams INTEGER DEFAULT 32,
    prize_pool TEXT,
    image_url TEXT,
    description TEXT,
    status TEXT DEFAULT 'REGISTRATION_OPEN',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    category TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    original_price NUMERIC(10, 2),
    stock_count INTEGER NOT NULL DEFAULT 0,
    image_url TEXT,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 11. AUDIT LOGS
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id),
    user_name TEXT NOT NULL,
    user_role TEXT NOT NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 12. ROW LEVEL SECURITY (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE courts ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_loyalty_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE coaches ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Public read players" ON players FOR SELECT USING (true);
CREATE POLICY "Public read levels" ON player_levels FOR SELECT USING (true);
CREATE POLICY "Public read courts" ON courts FOR SELECT USING (status != 'HIDDEN');
CREATE POLICY "Public read matches" ON matches FOR SELECT USING (true);
CREATE POLICY "Public read match_players" ON match_players FOR SELECT USING (true);
CREATE POLICY "Public read match_results" ON match_results FOR SELECT USING (true);
CREATE POLICY "Public read loyalty programs" ON loyalty_programs FOR SELECT USING (true);
CREATE POLICY "Public read loyalty tiers" ON loyalty_tiers FOR SELECT USING (true);
CREATE POLICY "Public read coaches" ON coaches FOR SELECT USING (true);
CREATE POLICY "Public read events" ON events FOR SELECT USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);

-- Authenticated Player actions
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Players can create matches" ON matches FOR INSERT WITH CHECK (true);
CREATE POLICY "Players can join match slots" ON match_players FOR INSERT WITH CHECK (true);
CREATE POLICY "Players can update own match results" ON match_results FOR INSERT WITH CHECK (true);
