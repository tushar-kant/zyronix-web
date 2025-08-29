import { Link } from 'react-router-dom';
import defaultImage from '../../../public/image2.jpeg'; // Replace with the correct path to your default image


const Projects = () => {
  // Array of project objects
  const projects = [
    {
      name: "ShowcaseHub",
      image: "/showcasehub_front.jpeg", // Replace with your actual image path or leave empty for testing fallback
      link: "/projects/showcasehub" // Route for the project details page
    },
    {
      name: "Node.js Snippet",
      image: "/public/image2.jpeg", // Replace with your actual image path
      link: "/projects/nodejs-snippet" // Route for the project details page
    },
    // Add more project objects here
  ];

  return (
    <section className="py-16 bg-dark-900 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#5046e6] mb-8">
          Our Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project) => (
            <div key={project.name} className="relative group">
              <Link to={project.link}>
                <div className="flex flex-col items-center text-center">
                  <h3 className="text-xl font-semibold mb-4">{project.name}</h3>
                  <img
                    src={project.image || defaultImage} // Use defaultImage if project image is not available
                    alt={project.name}
                    className="w-full h-64 object-cover rounded-lg shadow-lg transition-transform duration-300 transform group-hover:scale-105"
                  />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
