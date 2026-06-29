import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

console.log("=== MongoDB Connection Test ===");
console.log("URI from .env:", process.env.MONGODB_URI);
console.log("\nAttempting connection...\n");

mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 30000,
})
.then(() => {
    console.log("✅ SUCCESS! MongoDB Connected");
    console.log("Host:", mongoose.connection.host);
    console.log("Database:", mongoose.connection.name);
    process.exit(0);
})
.catch((error) => {
    console.error("❌ FAILED! Connection Error:");
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);
    
    if (error.reason && error.reason.servers) {
        console.error("\nServer Details:");
        error.reason.servers.forEach((server, host) => {
            console.error(`  ${host}:`, server.error?.message || server);
        });
    }
    process.exit(1);
});
