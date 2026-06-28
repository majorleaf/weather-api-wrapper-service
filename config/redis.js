import { createClient } from "redis";
import 'dotenv/config';

// initialize redis client 
// process redis url from the .env file

const redisClient = createClient({
    url: process.env.REDIS_URL
});

// event listener to know immediately if backend services goes down.

redisClient.on('error', (err) => {
    console.error('Redis Client Error', err);

});
redisClient.on('connect', () => {
    console.log('   successfully connected to redis.');
});

export default redisClient;