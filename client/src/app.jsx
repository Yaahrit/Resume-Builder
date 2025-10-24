import React, { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login, setLoading } from "./app/features/authSlice";
import api from "./config/api.js";
import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";
import Preview from "./pages/Preview";
import ResumeBuilder from "./pages/ResumeBuilder";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getUserData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      dispatch(setLoading(false));
      return;
    }

    try {
      const { data } = await api.get("/api/user/data", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.user) {
        dispatch(login({ token, user: data.user }));
      }
      dispatch(setLoading(false));
    } catch (error) {
      console.error(error.message);
      dispatch(setLoading(false));

      // Optional: logout user if token invalid/expired
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="builder/:resumeId" element={<ResumeBuilder />} />
        </Route>
        <Route path="/view/:resumeId" element={<Preview />} />
      </Routes>
    </>
  );
};

export default App;
