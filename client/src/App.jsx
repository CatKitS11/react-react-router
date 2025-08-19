import "./App.css";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (<div className="App">{/* Start coding here */}
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/view/:id" element={<ViewProductPage />} />
        <Route path="/product/create" element={<CreateProductPage />} />
        <Route path="/product/edit/:id" element={<EditProductPage />} />
      </Routes>
    </Router>
  </div>);
}

export default App;
