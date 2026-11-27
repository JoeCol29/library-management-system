import { defineConfig, env } from "prisma/config";
import "dotenv/config";   // make sure dotenv is installed

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"),   // this will now correctly read from .env
  },
});
