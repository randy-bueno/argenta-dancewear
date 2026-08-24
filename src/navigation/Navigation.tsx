import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home";
import { Header } from "../components/Header";
import { Store } from "../pages/Store";

export const Navigation = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route index path="/" element={<Home />} />
        <Route index path="/store" element={<Store />} />
      </Routes>
    </BrowserRouter>
  );
};
