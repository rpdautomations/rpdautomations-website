-- Offline SQL schema for fictional samples only; not deployed.
CREATE TABLE IF NOT EXISTS whosent_cards (
 id text PRIMARY KEY CHECK (id ~ '^[a-f0-9]{64}$'),
 sample text NOT NULL CHECK (sample IN ('robin','holly')),
 revoke_digest bytea NOT NULL CHECK (octet_length(revoke_digest)=32),
 expires_at timestamptz NOT NULL,
 reported boolean NOT NULL DEFAULT false
);
CREATE INDEX IF NOT EXISTS whosent_expiry ON whosent_cards(expires_at);
-- Application must use parameterized queries and transactions.
-- Reads must require expires_at > CURRENT_TIMESTAMP AND NOT reported.
-- Revocation must match id and digest atomically; never store raw credentials.
-- Purge expired rows regularly; no public report endpoint until moderation.
-- Capacity enforcement requires serialized creation, not a separate unlocked count.
-- No real content, vouchers or payments permitted.
