-- CampusTask database schema (PostgreSQL 13 or later)
-- Planned for Phase 3 of the project schedule. The Week 1 scaffold uses an
-- in-memory store with the same field names, so the service layer will not
-- need to change when this schema is adopted.

CREATE TABLE users (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name          VARCHAR(80)  NOT NULL,
    email         VARCHAR(255) NOT NULL,
    password_hash TEXT         NOT NULL,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- Emails are compared case-insensitively
CREATE UNIQUE INDEX ux_users_email_lower ON users (lower(email));

CREATE TABLE courses (
    id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    name    VARCHAR(60) NOT NULL,
    code    VARCHAR(20),
    CONSTRAINT ux_courses_user_name UNIQUE (user_id, name)
);

CREATE TABLE tasks (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    -- A deleted course must not delete tasks: they fall back to "General" (NULL)
    course_id   UUID         REFERENCES courses (id) ON DELETE SET NULL,
    title       VARCHAR(120) NOT NULL CHECK (char_length(trim(title)) >= 3),
    description TEXT         NOT NULL DEFAULT '' CHECK (char_length(description) <= 1000),
    due_date    DATE         NOT NULL,
    priority    VARCHAR(10)  NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    status      VARCHAR(12)  NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in-progress', 'done')),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- Most common queries: "my tasks ordered by due date" and "my tasks by status"
CREATE INDEX idx_tasks_user_due    ON tasks (user_id, due_date);
CREATE INDEX idx_tasks_user_status ON tasks (user_id, status);
CREATE INDEX idx_tasks_course      ON tasks (course_id);

CREATE TABLE reminders (
    id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id   UUID        NOT NULL REFERENCES tasks (id) ON DELETE CASCADE,
    remind_at TIMESTAMPTZ NOT NULL,
    channel   VARCHAR(10) NOT NULL DEFAULT 'email' CHECK (channel IN ('email', 'in_app')),
    sent      BOOLEAN     NOT NULL DEFAULT FALSE,
    sent_at   TIMESTAMPTZ
);

-- The scheduler only ever looks for reminders that are still unsent
CREATE INDEX idx_reminders_pending ON reminders (remind_at) WHERE sent = FALSE;
