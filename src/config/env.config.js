import dotenv from "dotenv";

dotenv.config();

if (!process.env.PORT) {
  console.error("Error: falta PORT");
  process.exit(1);
}

if (!process.env.NODE_ENV) {
  console.error("Error: falta NODE_ENV");
  process.exit(1);
}

export const envConfig = {
  port: Number(process.env.PORT),
  nodeEnv: process.env.NODE_ENV
};