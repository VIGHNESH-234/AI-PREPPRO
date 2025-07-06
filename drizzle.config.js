import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./utils/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url:'postgresql://neondb_owner:npg_TSWjk19tKbGO@ep-shiny-boat-a5rq400o-pooler.us-east-2.aws.neon.tech/AI-PREPPRO?sslmode=require',
  },
});

