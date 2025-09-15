import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../src/pages/Home";
import DetailsPage from "../src/pages/detailsPage";
import CustomToggleCard from "./components/sidebar/Index";
import FeedBack from "./pages/feedBack";
import '../src/App.css'
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <Router>
      <CustomToggleCard />
      <Toaster/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<DetailsPage />} />
        <Route path="/feedback" element={<FeedBack />} />
      </Routes>
    </Router>
  );
}

export default App;
