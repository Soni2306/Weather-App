import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";

// icons
import ThermostatIcon from '@mui/icons-material/Thermostat';
import OpacityIcon from '@mui/icons-material/Opacity';
import CloudIcon from '@mui/icons-material/Cloud';

export default function InfoBox({ info, loading, error }){
  const INIT_URL = "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=example";
  const HOT_URL = "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80";
  const COLD_URL = "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80";
  const RAINY_URL = "https://images.unsplash.com/photo-1664887981255-55ef7a62e19d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbnklMjBzZWFzb258ZW58MHx8MHx8fDA%3D";
  const SNOW_URL="https://images.unsplash.com/photo-1551582045-6ec9c11d8697?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFNOT1d8ZW58MHx8MHx8fDA%3D";

  const selectedImage = (() => {
    if (!info) return INIT_URL;
    const weather = (info.weather || '').toLowerCase();
    const humidity = Number(info.humidity);
    const temp = Number(info.temp);

    // Priority rules:
    // 1) Snow if very cold (temp < 3)
    if (!Number.isNaN(temp) && temp < 3) return SNOW_URL;
    // 2) Rain by humidity
    if (!Number.isNaN(humidity) && humidity > 60) return RAINY_URL;
    // 3) Description-driven checks
    if (weather.includes('snow')) return SNOW_URL;
    if (weather.includes('rain') || weather.includes('drizzle') || weather.includes('shower')) return RAINY_URL;
    // 4) General temperature thresholds
    if (!Number.isNaN(temp)) {
      if (temp > 15) return HOT_URL;
      if (temp < 15) return COLD_URL;
    }
    // Default
    return INIT_URL;
  })();

  return(
    <div className="InfoBox">
      <Card sx={{ maxWidth: 640, width: '100%' }}>
      <CardMedia
        sx={{ height: 200 }}
        image={selectedImage}
        title={info?.weather ?? 'weather'}
      />
<CardContent className="fade-in">
          {loading ? (
            <Typography>Loading...</Typography>
          ) : error ? (
            <Typography color="error">Error: {error}</Typography>
          ) : info ? (
            <>
              <Typography gutterBottom variant="h5" component="div">
                {info.city}
              </Typography>

              <div className="info-metrics" style={{ display: 'grid', gap: 10, marginTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <ThermostatIcon fontSize="medium" sx={{ color: '#ffb86b' }} />
                  <strong style={{ fontSize: '1.5rem' }}>{Math.round(info.temp)}°C</strong>
                  <span style={{ color: '#94a3b8', marginLeft: 12 }}>feels like {Math.round(info.feelsLike)}°C</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <OpacityIcon fontSize="medium" sx={{ color: '#9ad0ff' }} />
                  <strong style={{ fontSize: '1.1rem' }}>{info.humidity}%</strong>
                  <span style={{ color: '#94a3b8', marginLeft: 12 }}>humidity</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CloudIcon fontSize="medium" sx={{ color: '#cbd5e1' }} />
                  <span style={{ color: '#94a3b8' }}>{info.weather}</span>
                </div>

                <div style={{ display: 'flex', gap: 18, marginTop: 8 }}>
                  <div style={{ color: '#94a3b8' }}>min: {info.tempMin}°C</div>
                  <div style={{ color: '#94a3b8' }}>max: {info.tempMax}°C</div>
                </div>
              </div>
            </>
          ) : (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>Search a city to see weather info.</Typography>
          )}
        </CardContent>
    
    </Card>

    
    
    
    
    </div>
  )
}