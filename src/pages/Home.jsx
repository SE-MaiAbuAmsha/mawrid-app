import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import ServiceCardSkeleton from "../components/ServiceCardSkeleton";
import servicesData from "../data/services.json";
import { useState, useEffect } from "react";

function Home() {
  const [services, setServices] = useState(servicesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("الكل");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("my_services");
    if (saved) {
      setServices(JSON.parse(saved));
    }
  }, []);

  const filteredServices = services.filter((service) => {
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
          {isLoading ? (
            <>
              <ServiceCardSkeleton />
              <ServiceCardSkeleton />
              <ServiceCardSkeleton />
              <ServiceCardSkeleton />
            </>
          ) : (
            filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                name={service.name}
                type={service.type}
                location={service.location}
                status={service.status}
                lastUpdated={service.lastUpdated}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
