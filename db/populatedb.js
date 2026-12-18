import { Client } from "pg";

const SQL = `
  CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      category_name VARCHAR(100) NOT NULL,
      image_url VARCHAR(100) NOT NULL
  );

  INSERT INTO categories (category_name, image_url)
  VALUES ('Men', 'men.webp'), ('Women', 'women.webp'), ('Automatic', 'automatic.webp'), ('Gold', 'gold.webp'), ('Vintage', 'vintage.webp'), ('Diving', 'diving.webp');
  
  CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      product_name VARCHAR(100) NOT NULL, 
      category_id INTEGER REFERENCES categories(id),
      price NUMERIC(10, 2) NOT NULL,
      quantity INTEGER NOT NULL,
      image BYTEA
  );
`;

const main = async () => {
  const client = new Client({
    connectionString: process.env.DB_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
};

main();
