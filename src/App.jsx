import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
import servicesData from "./data/services.json";

function App() {
  return (
    <div className="min-h-screen bg-bg-main">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pb-10">
        <Hero />

        <div className="flex flex-col gap-4 mt-6">
          {servicesData.map((service) => {
            <ServiceCard
              key={service.id}
              name={service.name}
              location={service.location}
              status={service.status}
              timeAgo="منذ قليل"
            />;
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
