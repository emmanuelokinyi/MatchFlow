import React, { useEffect, useState } from "react";
import Landingpage from "./Landingpage.jsx";
import Brandsignup from "./Brandsignup.jsx";
import Creatorsignup from "./Creatorsignup.jsx";
import Branddashboard from "./Branddashboard.jsx";
import Creatordashboard from "./Creatordashboard.jsx";

export default function App() {
  const [page, setPage] = useState("landing");

  useEffect(() => {
    const userType = localStorage.getItem("userType");
    if (userType === "brand") setPage("brand-dashboard");
    if (userType === "creator") setPage("creator-dashboard");
  }, []);

  const navigate = (next) => {
    setPage(next);
    window.scrollTo(0, 0);
  };

  if (page === "landing") return <Landingpage onNavigate={navigate} />;
  if (page === "brand-signup") return <Brandsignup onNavigate={navigate} />;
  if (page === "creator-signup") return <Creatorsignup onNavigate={navigate} />;
  if (page === "brand-dashboard") return <Branddashboard onNavigate={navigate} />;
  if (page === "creator-dashboard") return <Creatordashboard onNavigate={navigate} />;

  return <Landingpage onNavigate={navigate} />;
}
