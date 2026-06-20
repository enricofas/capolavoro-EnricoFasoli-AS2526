import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CircuitLab from "@/pages/CircuitLab";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CircuitLab />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
