// handles incoming requests , checks the cache and decide whether to fetch new data or return saved data.

import redisClient from '../config/redis.js';
import { fetchWeatherFromAPI } from '../services/api.js';


export const getWeather = async (req, res ) => {
    const { city } = req.params;

    const cacheKey = `weather:${city.toLowerCase()}`;

    try {
        const cachedData = await redisClient.get(cacheKey);

        if (cachedData) {

            // if data exists in redis. Return it instantly.

            console.log(`[Serving weather for ${city}]`);
            return res.status(200).json({
                source: 'cache',
                data: JSON.parse(cachedData)
            });
        }


        // external api call.. .. if cache miss

        console.log(` fetching weather for ${city} from Open-meteo ... `);
        const weatherData = await fetchWeatherFromAPI(city);

        // save the fresh data to Redis using setEx( Set with Expiration).

        await redisClient.setEx(cacheKey, 3600, JSON.stringify(weatherData));


        // send the fresh data to the user 
        return res.status(200).json({
            source: 'api', 
            data: weatherData
        });

    } catch (error) {
        console.error(` Error processing weather for ${city}:`, error.message);

        if (error.message === 'CITY_NOT_FOUND') {
            return res.status(404).json({ error: `Could not find coordinates for city: ${city}`});
        }
        res.status(500).json({ error: ' An internal server error occurred.'});
    }

};