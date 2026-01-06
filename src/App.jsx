
import { useState } from 'react';
import SearchBox from './searchBox';
import InfoBox from './InfoBox';
import './App.css'

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY || "6f1e4c773fcf43867c2d981e403fd242";

  const fetchWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.message || 'API error');
        setWeather(null);
        setLoading(false);
        return;
      }
      const data = await res.json();
      const result = {
        city: data.name,
        temp: data.main.temp,
        tempMin: data.main.temp_min,
        tempMax: data.main.temp_max,
        humidity: data.main.humidity,
        feelsLike: data.main.feels_like,
        weather: data.weather?.[0]?.description ?? '',
      };
      setWeather(result);
    } catch (err) {
      setError(err.message || 'Network error');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Weather Today</h1>
        <p className="subtitle">Quick, clean weather at a glance ✨</p>
      </header>

      <main className="content">
        <SearchBox onSearch={fetchWeather} />
        <InfoBox info={weather} loading={loading} error={error} />
      </main>

      {/* floating mascot (variant changes with weather) */}
      {(() => {
        const variant = (() => {
          if (!weather) return 'default';
          const wdesc = (weather.weather || '').toLowerCase();
          const tempNum = Number(weather.temp);
          const hum = Number(weather.humidity);
          if ((!Number.isNaN(tempNum) && tempNum < 3) || wdesc.includes('snow')) return 'snow';
          if ((!Number.isNaN(hum) && hum > 60) || wdesc.includes('rain') || wdesc.includes('drizzle') || wdesc.includes('shower')) return 'rain';
          if (!Number.isNaN(tempNum) && tempNum > 15) return 'hot';
          return 'default';
        })();

        return (
          <div className={`floating-mascot mascot-${variant}`} aria-hidden>
            {variant === 'snow' && (
              <svg viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
                <g>
                  <circle cx="60" cy="36" r="20" fill="#fff" stroke="#e6f0ff" strokeWidth="2" />
                  <circle cx="60" cy="68" r="26" fill="#fff" stroke="#e6f0ff" strokeWidth="2" />
                  <circle cx="60" cy="100" r="14" fill="#fff" stroke="#e6f0ff" strokeWidth="2" />
                  <circle cx="52" cy="34" r="2" fill="#374151" />
                  <circle cx="68" cy="34" r="2" fill="#374151" />
                  <path d="M52 46 Q60 54 68 46" stroke="#6b4a00" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  {/* falling flakes */}
                  <g className="flake" transform="translate(14,6)">
                    <circle cx="6" cy="6" r="2" fill="#eaf2ff" />
                  </g>
                  <g className="flake" transform="translate(96,20)">
                    <circle cx="6" cy="6" r="2" fill="#eaf2ff" />
                  </g>
                  <g className="flake" transform="translate(64,6)">
                    <circle cx="6" cy="6" r="2" fill="#eaf2ff" />
                  </g>
                </g>
              </svg>
            )}

            {variant === 'rain' && (
              <svg viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
                <g>
                  <ellipse cx="60" cy="40" rx="36" ry="18" fill="#eef6ff" />
                  <ellipse cx="40" cy="44" rx="18" ry="12" fill="#eef6ff" />
                  <ellipse cx="80" cy="44" rx="18" ry="12" fill="#eef6ff" />
                  {/* drops */}
                  <g className="drop" transform="translate(46,62)"><path d="M4 0 Q6 8 4 12 Q2 8 4 0" fill="#7bd2ff" /></g>
                  <g className="drop" transform="translate(72,64)"><path d="M4 0 Q6 8 4 12 Q2 8 4 0" fill="#7bd2ff" /></g>
                  <g className="drop" transform="translate(58,68)"><path d="M4 0 Q6 8 4 12 Q2 8 4 0" fill="#7bd2ff" /></g>
                </g>
              </svg>
            )}

            {variant === 'hot' && (
              <svg viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="h" cx="50%" cy="40%">
                    <stop offset="0%" stopColor="#fff59d" />
                    <stop offset="100%" stopColor="#ffb74d" />
                  </radialGradient>
                </defs>
                <g>
                  <circle cx="60" cy="50" r="26" fill="url(#h)" stroke="#ffb74d" strokeWidth="2" />
                  <rect x="46" y="54" width="28" height="6" rx="3" fill="#374151" />
                  <rect x="36" y="46" width="12" height="6" rx="3" fill="#374151" transform="rotate(-12 36 46)" />
                  <rect x="72" y="46" width="12" height="6" rx="3" fill="#374151" transform="rotate(12 72 46)" />
                  {/* heat lines */}
                  <path className="heat" d="M32 18 C36 24 44 20 48 26" stroke="#ff9e40" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path className="heat" d="M88 18 C84 24 76 20 72 26" stroke="#ff9e40" strokeWidth="2" strokeLinecap="round" fill="none" />
                </g>
              </svg>
            )}

            {variant === 'default' && (
              <svg viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="g" cx="50%" cy="35%">
                    <stop offset="0%" stopColor="#fff59d" />
                    <stop offset="100%" stopColor="#ffd54f" />
                  </radialGradient>
                </defs>
                <g>
                  <circle cx="60" cy="44" r="26" fill="url(#g)" stroke="#ffb74d" strokeWidth="2" />
                  <circle cx="50" cy="44" r="3" fill="#374151" />
                  <circle cx="70" cy="44" r="3" fill="#374151" />
                  <path d="M48 54 Q60 64 72 54" stroke="#6b4a00" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <g transform="translate(18,70)">
                    <ellipse cx="26" cy="10" rx="24" ry="10" fill="#eef2ff" />
                    <ellipse cx="10" cy="10" rx="10" ry="8" fill="#eef2ff" />
                    <ellipse cx="38" cy="6" rx="8" ry="6" fill="#eef2ff" />
                  </g>
                </g>
              </svg>
            )}
          </div>
        );
      })()}

    </div>
  )
}

export default App;
