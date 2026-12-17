PRAGMA foreign_keys = ON;

-- ------------------------------------
-- TABLE: physician
-- ------------------------------------
CREATE TABLE physician (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    degree TEXT NOT NULL,
    gender TEXT NOT NULL,
    address TEXT NOT NULL
);

CREATE INDEX idx_full_name ON physician(full_name);
CREATE INDEX idx_degree ON physician(degree);
CREATE INDEX idx_gender ON physician(gender);
CREATE INDEX idx_address ON physician(address);

-- ------------------------------------
-- TABLE: language
-- ------------------------------------
CREATE TABLE language (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    physician_id INTEGER NOT NULL,
    language TEXT NOT NULL,

    FOREIGN KEY(physician_id)
        REFERENCES language(id)
        ON DELETE CASCADE
);


-- ------------------------------------
-- TABLE: specialty
-- ------------------------------------
CREATE TABLE specialty (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    physician_id INTEGER NOT NULL,
    specialty TEXT NOT NULL,

    FOREIGN KEY(physician_id)
        REFERENCES language(id)
        ON DELETE CASCADE
);