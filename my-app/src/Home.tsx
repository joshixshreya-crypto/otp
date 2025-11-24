import React from "react";
import Login from "./App";
import { Route, Routes } from "react-router-dom";
import OtpScreen from "./api/OtpScreen";
import Dashboard from "./dashboard";

const Home = () => {
  return (
    <Routes>
       <Route path="/" element={<Login />} />
        <Route path="/otp-screen" element={<OtpScreen />} />
        <Route path="/dashboard" element = {<Dashboard/>}></Route>
    </Routes>
  );
};

export default Home;
