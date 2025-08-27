import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import Settings from "./components/Settings";
import Reports from "./components/Reports";
import Track from "./components/Track";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* صفحة تسجيل الدخول */}
        <Route path="/" element={<Login />} />
        {/* الداشبورد هو Layout أساسي */}
        <Route path="/dashboard" element={<Dashboard />}>
          {/* الصفحة الافتراضية جوا الداشبورد */}
          <Route index element={<Home />} />
          <Route path="settings" element={<Settings />} />
          <Route path="home" element={<Home />} />
          <Route path="reports" element={<Reports />} /> {/* الجديد */}
          <Route path="track" element={<Track />} /> {/* الجديد */}
        </Route>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
