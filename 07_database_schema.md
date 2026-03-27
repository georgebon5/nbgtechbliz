# PROMPT 07 — Database Schema
**Task για LLM:** Δημιούργησε το PostgreSQL schema βάσει αυτού του spec. Πρόσθεσε indexes και constraints.

## Alignment με το Challenge Brief
- Το schema πρέπει να εξυπηρετεί τον πυρήνα του challenge:
  - Οικονομική εκπαίδευση νέων 8-17
  - Πρακτική διαχείριση χρημάτων
  - Κάρτα με γονικό έλεγχο
  - Ισχυρή ασφάλεια/συμμόρφωση για ανήλικους
- Extra entities (gamification, social, give, invest sim) διατηρούνται ως strategic extension, όχι αντικατάσταση του core.

---

## Core Tables

### users
```sql
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           VARCHAR(255) UNIQUE NOT NULL,
  phone           VARCHAR(20),
  role            VARCHAR(20) NOT NULL CHECK (role IN ('parent', 'child_explorer', 'child_navigator')),
  display_name    VARCHAR(100) NOT NULL,
  handle          VARCHAR(15) UNIQUE,        -- @handle, only for children
  date_of_birth   DATE,                       -- required for children
  avatar_url      TEXT,
  nbg_account_id  VARCHAR(100),              -- linked NBG i-bank account (parents)
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### family_links (γονέας ↔ παιδί)
```sql
CREATE TABLE family_links (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id       UUID NOT NULL REFERENCES users(id),
  child_id        UUID NOT NULL REFERENCES users(id),
  status          VARCHAR(20) DEFAULT 'active' CHECK (status IN ('pending', 'active', 'revoked')),
  link_code       VARCHAR(6),                -- 6-digit code για σύνδεση
  consent_given   BOOLEAN DEFAULT FALSE,     -- GDPR parental consent
  consent_date    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(parent_id, child_id)
);
```

### accounts (ο οικονομικός λογαριασμός κάθε παιδιού)
```sql
CREATE TABLE accounts (
  id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id                UUID NOT NULL REFERENCES users(id) UNIQUE,
  total_balance           DECIMAL(10,2) DEFAULT 0.00,
  bucket_spend            DECIMAL(10,2) DEFAULT 0.00,
  bucket_save             DECIMAL(10,2) DEFAULT 0.00,
  bucket_give             DECIMAL(10,2) DEFAULT 0.00,
  bucket_invest           DECIMAL(10,2) DEFAULT 0.00,  -- null for Explorer
  alloc_spend_pct         INT DEFAULT 60,  -- % of incoming money → spend
  alloc_save_pct          INT DEFAULT 30,
  alloc_give_pct          INT DEFAULT 10,
  alloc_invest_pct        INT DEFAULT 0,
  roundup_enabled         BOOLEAN DEFAULT FALSE,
  roundup_destination     VARCHAR(10) DEFAULT 'save', -- spend|save|give|invest
  card_id                 UUID,
  card_status             VARCHAR(20) DEFAULT 'active',  -- active|frozen|blocked
  card_design             VARCHAR(50) DEFAULT 'default',
  health_score            INT DEFAULT 50,   -- 0-100, recalculated daily
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT alloc_total CHECK (alloc_spend_pct + alloc_save_pct + alloc_give_pct + alloc_invest_pct = 100)
);
```

### transactions
```sql
CREATE TABLE transactions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id        UUID NOT NULL REFERENCES accounts(id),
  amount            DECIMAL(10,2) NOT NULL,  -- negative = expense, positive = income
  type              VARCHAR(30) NOT NULL CHECK (type IN (
                    'allowance', 'chore_reward', 'transfer_in', 'transfer_out',
                    'purchase', 'roundup', 'savings_interest', 'donation',
                    'coins_purchase', 'refund')),
  bucket_affected   VARCHAR(10) NOT NULL,    -- spend|save|give|invest
  merchant_name     VARCHAR(200),
  merchant_mcc      VARCHAR(4),             -- Merchant Category Code
  category          VARCHAR(50),            -- food|gaming|transport|education|shopping|entertainment|other
  description       TEXT,
  initiated_by      UUID REFERENCES users(id),  -- parent or child
  status            VARCHAR(20) DEFAULT 'completed',
  is_flagged        BOOLEAN DEFAULT FALSE,  -- "Teach Mode" flag
  flag_message      TEXT,
  roundup_amount    DECIMAL(10,2),          -- αν αυτή η αγορά trigger roundup
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_transactions_account ON transactions(account_id);
CREATE INDEX idx_transactions_created ON transactions(created_at);
CREATE INDEX idx_transactions_category ON transactions(category);
```

### spending_limits
```sql
CREATE TABLE spending_limits (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id      UUID NOT NULL REFERENCES accounts(id),
  limit_type      VARCHAR(20) NOT NULL CHECK (limit_type IN ('daily', 'per_transaction', 'category_monthly')),
  category        VARCHAR(50),   -- null = applies to all
  amount          DECIMAL(10,2) NOT NULL,
  time_start      TIME,          -- π.χ. 09:00
  time_end        TIME,          -- π.χ. 21:00
  created_by      UUID REFERENCES users(id),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### chores
```sql
CREATE TABLE chores (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_link_id  UUID NOT NULL REFERENCES family_links(id),
  title           VARCHAR(200) NOT NULL,
  description     TEXT,
  reward_eur      DECIMAL(10,2) NOT NULL,
  reward_coins    INT DEFAULT 0,
  frequency       VARCHAR(20) DEFAULT 'once',  -- once|daily|weekly|monthly
  status          VARCHAR(20) DEFAULT 'pending',  -- pending|completed|approved|rejected
  due_date        DATE,
  completed_at    TIMESTAMPTZ,
  approved_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### scheduled_allowances
```sql
CREATE TABLE scheduled_allowances (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_link_id  UUID NOT NULL REFERENCES family_links(id),
  amount          DECIMAL(10,2) NOT NULL,
  frequency       VARCHAR(20) NOT NULL,  -- weekly|monthly|friday
  next_payment    DATE NOT NULL,
  bonus_rule      JSONB,                 -- {"condition": "manual", "bonus_amount": 5.00}
  is_active       BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Gamification Tables

### gamification_profiles
```sql
CREATE TABLE gamification_profiles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id        UUID NOT NULL REFERENCES users(id) UNIQUE,
  coins_balance   INT DEFAULT 0,
  xp_total        INT DEFAULT 0,
  level           INT DEFAULT 1,
  streak_current  INT DEFAULT 0,
  streak_max      INT DEFAULT 0,
  streak_last_day DATE,
  streak_freeze_available INT DEFAULT 1,  -- resets monthly
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### badges
```sql
CREATE TABLE badges (
  id              VARCHAR(50) PRIMARY KEY,  -- e.g. 'saver_rookie'
  name            VARCHAR(100) NOT NULL,
  description     TEXT,
  tier            VARCHAR(10) CHECK (tier IN ('bronze', 'silver', 'gold', 'nbg_special')),
  icon_url        TEXT,
  xp_reward       INT DEFAULT 0,
  coins_reward    INT DEFAULT 0
);

CREATE TABLE user_badges (
  child_id        UUID REFERENCES users(id),
  badge_id        VARCHAR(50) REFERENCES badges(id),
  earned_at       TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (child_id, badge_id)
);
```

---

## Education Tables

### missions
```sql
CREATE TABLE missions (
  id              VARCHAR(50) PRIMARY KEY,  -- e.g. 'mission_1_1'
  island          INT NOT NULL,
  order_in_island INT NOT NULL,
  title           VARCHAR(200) NOT NULL,
  type            VARCHAR(20) CHECK (type IN ('video', 'story', 'quiz', 'action', 'boss_quiz')),
  character       VARCHAR(20),             -- solon|artemis|haris
  duration_min    INT,
  xp_reward       INT DEFAULT 100,
  coins_reward    INT DEFAULT 20,
  min_age_group   VARCHAR(20) DEFAULT 'explorer',  -- explorer|navigator
  prerequisite_id VARCHAR(50) REFERENCES missions(id),
  content_url     TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_missions (
  child_id        UUID REFERENCES users(id),
  mission_id      VARCHAR(50) REFERENCES missions(id),
  status          VARCHAR(20) DEFAULT 'locked',  -- locked|available|in_progress|completed
  score           INT,                           -- quiz score %
  completed_at    TIMESTAMPTZ,
  attempts        INT DEFAULT 0,
  PRIMARY KEY (child_id, mission_id)
);
```

---

## Social Tables

### squad_goals
```sql
CREATE TABLE squad_goals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           VARCHAR(200) NOT NULL,
  target_amount   DECIMAL(10,2) NOT NULL,
  current_amount  DECIMAL(10,2) DEFAULT 0.00,
  deadline        DATE,
  created_by      UUID REFERENCES users(id),
  status          VARCHAR(20) DEFAULT 'active',  -- active|completed|cancelled
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE squad_goal_members (
  squad_goal_id   UUID REFERENCES squad_goals(id),
  child_id        UUID REFERENCES users(id),
  contribution    DECIMAL(10,2) DEFAULT 0.00,
  target_share    DECIMAL(10,2),               -- κάθε μέλος πόσο πρέπει να συνεισφέρει
  joined_at       TIMESTAMPTZ DEFAULT NOW(),
  parent_approved BOOLEAN DEFAULT FALSE,
  PRIMARY KEY (squad_goal_id, child_id)
);

CREATE TABLE squad_messages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  squad_goal_id   UUID REFERENCES squad_goals(id),
  sender_id       UUID REFERENCES users(id),
  content         VARCHAR(100) NOT NULL,
  is_flagged      BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### donations
```sql
CREATE TABLE donations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id        UUID REFERENCES users(id),
  ngo_id          VARCHAR(50) NOT NULL,
  amount_child    DECIMAL(10,2) NOT NULL,
  amount_nbg_match DECIMAL(10,2) DEFAULT 0.00,
  total_donated   DECIMAL(10,2) NOT NULL,
  status          VARCHAR(20) DEFAULT 'completed',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Redis Keys (Caching & Real-time)

```
session:{user_id}                  → JWT session data (TTL: 24h)
rate_limit:{user_id}:{endpoint}    → Request count (TTL: 1min)
squad_goal:{squad_id}:members      → Real-time member balances
streak:{child_id}:today_active     → Has user been active today (TTL: until midnight)
health_score:{child_id}:cache      → Cached score (TTL: 1h)
notifications:{user_id}:pending    → Unread notification count
```

---
**→ Επόμενο:** `08_api_endpoints.md`
