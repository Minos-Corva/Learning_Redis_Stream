import { POAnalytics } from "./repository/POAnalytics.js";
import { createClient } from "redis";

const client = createClient();
await client.connect();

const consumer = new POAnalytics(client,"c1","Alice");
await consumer.createGroup();

while(await consumer.consume());
console.log("Data Consumed Terminating...");

await client.close();