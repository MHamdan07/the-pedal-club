-- THE PADEL RANGE — OFFICIAL DATABASE SCHEMA & RLS POLICIES
-- Target: PostgreSQL / Supabase

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
CREATE TYPE division_type AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'PRO');
CREATE TYPE challenge_status_type AS ENUM ('PENDING', 'ACCEPTED', 'DECLINED', 'CANCELLED', 'COMPLETED');
CREATE TYPE match_status_type AS ENUM ('SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED');
CREATE TYPE court_status_type AS ENUM ('AVAILABLE', 'BOOKED', 'MAINTENANCE');
CREATE TYPE booking_status_type AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'NO_SHOW');
CREATE TYPE payment_status_type AS ENUM ('PENDING', 'PAID', 'REFUNDED', 'FAILED');
CREATE TYPE user_role_type AS ENUM ('PLAYER', 'COACH', 'STAFF', 'ADMIN', 'SUPER_ADMIN');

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

CREATE TABLE players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    avatar TEXT,
    division division_type DEFAULT 'BEGINNER',
    rating NUMERIC(3, 1) DEFAULT 2.5,
    rank INTEGER DEFAULT 999,
    best_rank INTEGER DEFAULT 999,
    matches_played INTEGER DEFAULT 0,
    wins INTEGER DEFAULT 0,
    losses INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    trend INTEGER DEFAULT 0,
    preferred_side TEXT DEFAULT 'Right',
    racket TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. TEAMS & LADDER ENTRIES
CREATE TABLE teams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    division division_type DEFAULT 'BEGINNER',
    rank INTEGER DEFAULT 999,
    previous_rank INTEGER DEFAULT 999,
    trend INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    wins INTEGER DEFAULT 0,
    losses INTEGER DEFAULT 0,
    matches_played INTEGER DEFAULT 0,
    win_rate NUMERIC(5, 2) DEFAULT 0,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE team_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'PLAYER',
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(team_id, player_id)
);

-- 5. COURTS & BOOKINGS
CREATE TABLE courts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    number INTEGER UNIQUE NOT NULL,
    name TEXT NOT NULL,
    court_type TEXT DEFAULT 'Panoramic Championship',
    surface TEXT DEFAULT 'Mondo Supercourt XN',
    lighting TEXT DEFAULT 'LED Pro 1000 Lux',
    hourly_rate NUMERIC(10, 2) NOT NULL DEFAULT 4500.00,
    status court_status_type DEFAULT 'AVAILABLE',
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    court_id UUID NOT NULL REFERENCES courts(id) ON DELETE CASCADE,
    player_id UUID REFERENCES players(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 60,
    total_price NUMERIC(10, 2) NOT NULL,
    status booking_status_type DEFAULT 'CONFIRMED',
    payment_status payment_status_type DEFAULT 'PENDING',
    payment_method TEXT DEFAULT 'CASH_AT_VENUE',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. CHALLENGES & MATCHES
CREATE TABLE challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    challenger_team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    defender_team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    division division_type NOT NULL,
    proposed_date DATE NOT NULL,
    proposed_time_slot TEXT NOT NULL,
    court_id UUID REFERENCES courts(id),
    status challenge_status_type DEFAULT 'PENDING',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    division division_type NOT NULL,
    team1_id UUID NOT NULL REFERENCES teams(id),
    team2_id UUID NOT NULL REFERENCES teams(id),
    court_id UUID REFERENCES courts(id),
    match_date DATE NOT NULL,
    match_time TIME NOT NULL,
    score TEXT,
    winner_team_id UUID REFERENCES teams(id),
    status match_status_type DEFAULT 'SCHEDULED',
    duration_minutes INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. COACHES & COACHING SESSIONS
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

CREATE TABLE coaching_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    coach_id UUID NOT NULL REFERENCES coaches(id) ON DELETE CASCADE,
    player_id UUID REFERENCES players(id),
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    session_type TEXT NOT NULL,
    session_date DATE NOT NULL,
    session_time TIME NOT NULL,
    duration_minutes INTEGER DEFAULT 60,
    total_price NUMERIC(10, 2) NOT NULL,
    status TEXT DEFAULT 'CONFIRMED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. EVENTS & TOURNAMENTS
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

CREATE TABLE event_registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    team_name TEXT NOT NULL,
    player1_name TEXT NOT NULL,
    player2_name TEXT NOT NULL,
    contact_phone TEXT NOT NULL,
    contact_email TEXT,
    payment_status payment_status_type DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. SHOP PRODUCTS & ORDERS
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    category TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    original_price NUMERIC(10, 2),
    stock_count INTEGER NOT NULL DEFAULT 0,
    rating NUMERIC(2, 1) DEFAULT 5.0,
    image_url TEXT,
    is_best_seller BOOLEAN DEFAULT FALSE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    shipping_address TEXT NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status payment_status_type DEFAULT 'PENDING',
    order_status TEXT DEFAULT 'PROCESSING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity INTEGER NOT NULL DEFAULT 1,
    unit_price NUMERIC(10, 2) NOT NULL
);

-- 10. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE courts ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE coaches ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Public courts are viewable by everyone" ON courts FOR SELECT USING (true);
CREATE POLICY "Public ladder teams viewable by everyone" ON teams FOR SELECT USING (true);
CREATE POLICY "Public matches viewable by everyone" ON matches FOR SELECT USING (true);
CREATE POLICY "Public coaches viewable by everyone" ON coaches FOR SELECT USING (true);
CREATE POLICY "Public events viewable by everyone" ON events FOR SELECT USING (true);
CREATE POLICY "Public products viewable by everyone" ON products FOR SELECT USING (true);

-- Authenticated player actions
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Players can create bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Players can view bookings" ON bookings FOR SELECT USING (true);
