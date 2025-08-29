

const services = [
  {
    title: "AI Solutions",
    description: "Providing advanced AI-driven solutions to optimize business processes and decision-making.",
    icon: "🤖",
  },
  {
    title: "Blockchain Development",
    description: "Building secure and scalable blockchain applications to transform industries.",
    icon: "🔗",
  },
  {
    title: "SaaS Products",
    description: "Offering a range of SaaS products to streamline operations and enhance productivity.",
    icon: "☁️",
  },
  {
    title: "Cloud Computing",
    description: "Delivering reliable cloud computing services to ensure scalability and security.",
    icon: "🌩️",
  },
  {
    title: "Custom Software Development",
    description: "Developing tailored software solutions to meet specific business needs.",
    icon: "💻",
  },
  {
    title: "Tech Consultation",
    description: "Providing expert consultation to drive innovation and business growth.",
    icon: "💡",
  },
];

const ServiceCard = ({ title, description, icon }: { title: string; description: string; icon: string }) => (
  <div className="flex flex-col items-center p-6 bg-gradient-to-r from-gray-700  to-gray-900 rounded-lg shadow-lg transition-transform transform hover:scale-105">
    <div className="text-4xl">{icon}</div>
    <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
    <p className="mt-2 text-gray-300 text-center">{description}</p>
  </div>
);


const ServicesSection = () => {
  return (
    <section className="py-12 bg-dark-900 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} title={service.title} description={service.description} icon={service.icon} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
