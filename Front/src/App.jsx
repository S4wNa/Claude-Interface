import { useState } from "react";
import MainChatBefore from "./pages/MainChatBefore";
import "./index.css";
import Page from "./pages/Page";
import { Routes, Route } from "react-router-dom";
import SignIn from "./pages/SignIn";
import { Home } from "lucide-react";
import SignUp from "./pages/SignUp";
import Layout from "./component/Layout";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<MainChatBefore />} />
          <Route path="/chat" element={<Home />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
