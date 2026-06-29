import { MongoClient } from "mongodb";

const uri =
    "mongodb+srv://admin:Pooja28293@cluster0.qwczzuo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        console.log("Connected Successfully");
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

run();