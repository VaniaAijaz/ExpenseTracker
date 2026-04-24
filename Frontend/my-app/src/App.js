import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GetData from "./GetData";
import Form from "./Components/Form";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/lao" element={<GetData />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
