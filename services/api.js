// API
import axios from 'axios';
//External api . .. chaining two api since open-meteo needs longitude and latitude to get weather
export const fetchWeatherFromAPI = async (city) => {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&format=json`;
    const geoResponse = await axios.get(geoUrl);


    if (!geoResponse.data.results || geoResponse.data.results.length=== 0 ) {
        throw new Error ('CITY_NOT_FOUND');
    }
  const latitude = geoResponse.data.results[0].latitude;
  const longitude = geoResponse.data.results[0].longitude;

const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
const weatherResponse = await axios.get(weatherUrl);

return weatherResponse.data;


};