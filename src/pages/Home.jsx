import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import servicesData from "../data/services.json";
import { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("الكل");

  const filteredServices = servicesData.filter((service) => {
    const matchesSearch = service.name.includes(searchTerm);
    const matchesFilter =
      selectedFilter === "الكل" || service.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 pb-10">
        <Hero
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              name={service.name}
              type={service.type}
              location={service.location}
              status={service.status}
              lastUpdated={service.lastUpdated}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
