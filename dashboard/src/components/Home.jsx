import { useState } from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [mobileTab, setMobileTab] = useState("portfolio");

  return (
    <>
      <TopBar mobileTab={mobileTab} setMobileTab={setMobileTab} />
      <Dashboard mobileTab={mobileTab} setMobileTab={setMobileTab} />
    </>
  );
};

export default Home;
