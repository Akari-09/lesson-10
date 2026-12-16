import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import WeatherPage from "./pages/WeatherPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/weather/:code" element={<WeatherPage />} />
    </Routes>
  );
}

export default App;
