SET TIMEZONE TO 'UTC';

/*
sudo apt install postgresql-contrib
*/

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
    id uuid PRIMARY KEY,
    name varchar(50) NOT NULL
)


CREATE TABLE userPasswords (
    userId uuid REFERENCES users (id),
    hash text
)
