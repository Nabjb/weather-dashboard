# Weather Dashboard

A simple weather app built with **React**. Search any city to see the current weather and a 7-day forecast.

**Live demo:** https://weather-dashboard-two-coral.vercel.app/

## Features

- Search any city in the world
- Current temperature, wind speed and weather conditions with icons
- 7-day forecast with daily highs and lows
- Loads Nicosia's weather by default when the page opens
- Loading and "city not found" messages
- Responsive layout for phones and desktops

## How it works

1. The city name is sent to the **Open-Meteo Geocoding API**, which returns its coordinates.
2. Those coordinates are sent to the **Open-Meteo Forecast API**, which returns the current weather and the 7-day forecast.
3. React stores the results in state and renders them.

## Built with

- React (useState, useEffect)
- JavaScript (fetch, promises)
- CSS (Flexbox, Grid, media queries)
- Vite
- [Open-Meteo API](https://open-meteo.com/) (free, no API key needed)
- Deployed on Vercel

## Run it locally

```bash
cd weather-dashboard
npm install
npm run dev
```
