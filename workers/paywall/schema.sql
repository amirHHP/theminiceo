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
