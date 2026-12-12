import { useState } from "react";
import Hero from "./Hero";
import CreateTickets from "./CreateTickets";

const SupportPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <CreateTickets searchQuery={searchQuery} />
    </>
  );
};

export default SupportPage;
