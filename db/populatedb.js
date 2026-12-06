import { Client } from "pg";

const SQL = `
  CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      category_name VARCHAR(100) NOT NULL
      image_url VARCHAR(100) NOT NULL
  );

  INSERT INTO categories (category_name, image_url)
  VALUES ('Men', '/images/men.webp'), ('Women', '/images/women.webp'), ('Automatic', '/images/automatic.webp'), ('Gold', '/images/gold.webp'), ('Vintage', '/images/vintage.webp'), ('Diving', '/images/diving.webp');
  
  CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      product_name VARCHAR(100) NOT NULL, 
      category_id INTEGER REFERENCES categories(id),
      price INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      image BYTEA
  );
`;

// INSERT INTO products (product_name, price, category_id, quantity, image_url)
// VALUES ('banana', 5.5, 1, 10, NULL);

const main = async () => {
  const client = new Client({
    connectionString: process.env.LOCAL_DB_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
};

main();
