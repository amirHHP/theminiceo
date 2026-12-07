-- Schema for theminiceo Crypto Paywall D1 Database
-- Table: redeemed_transactions
-- Primary Key: tx_hash ensures ACID uniqueness and replay protection

CREATE TABLE IF NOT EXISTS redeemed_transactions (
    tx_hash TEXT PRIMARY KEY,
    network TEXT NOT NULL,
    book_id TEXT NOT NULL,
    email TEXT NOT NULL,
    sender_address TEXT NOT NULL,
    amount_raw TEXT NOT NULL,
    block_number INTEGER NOT NULL,
    redeemed_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_redeemed_book_email ON redeemed_transactions (book_id, email);
CREATE INDEX IF NOT EXISTS idx_redeemed_network_redeemed_at ON redeemed_transactions (network, redeemed_at);

-- Interactive framework tools: daily counts and summary emails.
-- Created at runtime as well (CREATE TABLE IF NOT EXISTS) so an existing D1 picks them up.

CREATE TABLE IF NOT EXISTS tool_events (
    day TEXT NOT NULL,
    tool TEXT NOT NULL,
    event TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, tool, event)
);

CREATE TABLE IF NOT EXISTS tool_leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    tool TEXT NOT NULL,
    lang TEXT NOT NULL DEFAULT 'fa',
    summary TEXT NOT NULL,
    share_url TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tool_leads_email_tool ON tool_leads (email, tool, created_at);

-- =============================================================================
-- Course Learning Hub Tables (Enrollments, Passwordless Login, Progress)
-- =============================================================================

CREATE TABLE IF NOT EXISTS course_enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    course_id TEXT NOT NULL,
    student_name TEXT NOT NULL DEFAULT '',
    payment_ref TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'manual',
    status TEXT NOT NULL DEFAULT 'active',
    granted_at INTEGER NOT NULL,
    expires_at INTEGER,
    UNIQUE (email, course_id)
);

CREATE INDEX IF NOT EXISTS idx_course_enrollments_email ON course_enrollments (email, status);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_course ON course_enrollments (course_id, status);

CREATE TABLE IF NOT EXISTS course_login_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    code_hash TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    used_at INTEGER,
    created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_course_login_codes_email ON course_login_codes (email, created_at);

CREATE TABLE IF NOT EXISTS course_progress (
    email TEXT NOT NULL,
    course_id TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    completed_at INTEGER,
    state_json TEXT NOT NULL DEFAULT '{}',
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (email, course_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS course_lesson_overrides (
    course_id TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    storage TEXT,
    video_key TEXT,
    text_fa TEXT,
    text_en TEXT,
    attachments_json TEXT,
    interactive_json TEXT,
    is_published INTEGER NOT NULL DEFAULT 1,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (course_id, lesson_id)
);
