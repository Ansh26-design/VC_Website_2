const { Client } = require("pg");

export const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

client
  .connect()
  .then(() => console.log("Connected to PostgreSQL"))
  .catch((err: { stack: any }) => console.error("Connection error", err.stack));
