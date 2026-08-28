import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";

const envPath = fileURLToPath(new URL("../.env", import.meta.url));

if (existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const mongoUri = process.env.MONGO_URI;

export async function connectMongo() {
  if (!mongoUri) {
    throw new Error(".env의 MONGO_URI를 읽을 수 없습니다.");
  }

  await mongoose.connect(mongoUri);
  console.log("연결 성공 (MongoDB Atlas)");
}
