import { useState } from 'react';

// Example icons, replace these with actual icon imports
const Icons = {
  React: 'https://img.icons8.com/color/48/000000/react-native.png',
  Angular: 'https://img.icons8.com/color/48/000000/angularjs.png',
  NodeJS: 'https://img.icons8.com/color/48/000000/nodejs.png',
  SpringBoot: 'https://img.icons8.com/color/48/000000/spring-logo.png',
  AWS: 'https://img.icons8.com/color/48/000000/amazon-web-services.png',
  Azure: 'https://img.icons8.com/color/48/000000/azure-planet.png',
  MongoDB: 'https://img.icons8.com/color/48/000000/mongodb.png',
  Postgres: 'https://img.icons8.com/color/48/000000/postgresql.png',
  ReactNative: 'https://img.icons8.com/color/48/000000/react-native.png',
  Git: 'https://img.icons8.com/color/48/000000/git.png',
  Vercel: 'https://img.icons8.com/color/48/000000/vercel.png',
  Render: 'https://img.icons8.com/color/48/000000/render.png',
};

const TabsSection = () => {
  const [activeTab, setActiveTab] = useState('frontend');

  const frontend = [
    { name: 'React', image: Icons.React },
    { name: 'Angular', image: Icons.Angular },
  ];

  const backend = [
    { name: 'Node.js', image: Icons.NodeJS },
    { name: 'Spring Boot', image: Icons.SpringBoot },
  ];

  const mobile = [
    { name: 'React Native', image: Icons.ReactNative },
  ];

  const cloud = [
    { name: 'AWS', image: Icons.AWS },
  ];

  const database = [
    { name: 'MongoDB', image: Icons.MongoDB },
    { name: 'Postgres', image: Icons.Postgres },
  ];

  const tools = [
    { name: 'Git', image: Icons.Git },
    { name: 'Vercel', image: Icons.Vercel },
    { name: 'Render', image: Icons.Render },
  ];

  const getContent = () => {
    switch (activeTab) {
      case 'frontend':
        return frontend;
      case 'backend':
        return backend;
      case 'mobile':
        return mobile;
      case 'cloud':
        return cloud;
      case 'database':
        return database;
      case 'tools':
        return tools;
      default:
        return [];
    }
  };

  return (
    <section className="py-12 bg-dark-900 text-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Our Expertise</h2>
        <div className="flex flex-wrap justify-center mb-8">
          {['frontend', 'backend', 'mobile', 'cloud', 'database', 'tools'].map(tab => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-t-lg font-semibold mx-2 my-1 ${activeTab === tab ? 'bg-gradient-to-r from-blue-500 to-blue-700' : 'bg-gray-800 hover:bg-gray-700'} transition-all`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-lg">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {getContent().map((item, index) => (
              <div
                key={index}
                className="relative flex items-center justify-center bg-gradient-to-r from-gray-700 to-blue-900 rounded-full p-4 text-center overflow-hidden transition-transform transform hover:scale-105 group"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 object-cover rounded-full"
                />
                <h3 className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-75 text-white text-lg font-semibold p-2 transform translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0 group-hover:opacity-100 opacity-0">
                  {item.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TabsSection;
