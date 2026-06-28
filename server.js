import express from 'express';
import 'dotenv/config';
import redisClient from './config/redis.js';
import weatherRoutes from './routes/weather.js';

const app = express();

app.use(express.json());



app.use('/api/weather', weatherRoutes);






app.get('/', ( req, res ) => {
      res.json({ message: "welcome to weather api wrapper service "})
});

app.use( ( req, res ) => {
    res.status(404).json({ error: " Not found , use weather/city "});
});




try {
        await redisClient.connect();


    app.listen(8000, () => { console.log(`server running on PORT 8000`)});

} catch (error) {
  console.error(' Failed to start the server due to Redis connection issue:', error);
  process.exit(1);
}
