CREATE TABLE IF NOT EXISTS book_a_demo_table (
  id SERIAL PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  email_id VARCHAR(255),
  phone_no TEXT,
  website_url TEXT,
  date DATE,               
  time TIME,               
  message_data TEXT,
  time_zone TEXT,
  addedon DATE             
);
