import mongoose from "mongoose";
import dns from "node:dns";

const DEFAULT_SRV_DNS_SERVERS = ["8.8.8.8", "1.1.1.1"];

const configureDnsForSrvUri = (protocol) => {
  if (protocol !== "mongodb+srv:") {
    return;
  }

  const configuredServers = process.env.DNS_SERVERS?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);
  const dnsServers = configuredServers?.length ? configuredServers : DEFAULT_SRV_DNS_SERVERS;

  dns.setServers(dnsServers);
};

const getMongoUri = () => {
  const mongoUri = process.env.MONGO_URI?.trim();
  const dbName = (process.env.DB_NAME || "chat-woot").trim();

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing from the environment");
  }

  let parsedUri;
  try {
    parsedUri = new URL(mongoUri);
  } catch {
    throw new Error("MONGO_URI is not a valid MongoDB connection string");
  }

  if (!["mongodb:", "mongodb+srv:"].includes(parsedUri.protocol)) {
    throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://");
  }

  configureDnsForSrvUri(parsedUri.protocol);

  if (!parsedUri.pathname || parsedUri.pathname === "/") {
    parsedUri.pathname = `/${dbName}`;
  }

  return parsedUri.toString();
};

export const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => console.log("DB Connected"));
    mongoose.connection.on("error", (error) => console.error("DB connection error:", error.message));
    mongoose.connection.on("disconnected", () => console.log("DB Disconnected"));

    await mongoose.connect(getMongoUri(), {
      serverSelectionTimeoutMS: 10000,
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};
