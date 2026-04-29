import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// FORCE LOAD .env FROM ROOT
dotenv.config({ path: path.resolve(__dirname, ".env") });
import "dotenv/config";

console.log("CWD:", process.cwd());
console.log("ENV FILE VALUE:", process.env.DB_PASSWORD);

import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});