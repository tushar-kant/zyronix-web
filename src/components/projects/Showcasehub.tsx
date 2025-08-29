

const Showcasehub = () => {
  return (
    <div className="py-16 bg-dark-900 text-white">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-center text-[#5046e6] mb-8">
          ShowcaseHub
        </h1>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            <img
              src="/showcasehub_demo1.jpeg"
              alt="Node.js Snippet 1"
              className="w-1/3 h-auto max-w-xs object-cover rounded-lg shadow-lg"
            />
            <img
              src="/showcasehub_demo2.jpeg"
              alt="Node.js Snippet 2"
              className="w-1/3 h-auto max-w-xs object-cover rounded-lg shadow-lg"
            />
            <img
              src="/showcasehub_demo3.jpeg"
              alt="Node.js Snippet 3"
              className="w-1/3 h-auto max-w-xs object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>


        {/* Project Introduction */}
        <p className="text-lg mb-8">
          Welcome to ShowcaseHub.tech, a premier platform designed to help you showcase your projects, skills, and achievements in a sleek and professional manner. Whether you're a developer, designer, or any other professional, ShowcaseHub.tech provides a versatile and customizable portfolio solution that highlights your work and impresses potential clients or employers.
        </p>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-center text-[#5046e6] mb-6">
            Key Features
          </h2>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li>
              <strong>Customizable Portfolios:</strong> Choose from a range of templates and styles to create a portfolio that reflects your unique brand and personality.
            </li>
            <li>
              <strong>Interactive Project Galleries:</strong> Display your work in an engaging way with interactive galleries that make your projects stand out.
            </li>
            <li>
              <strong>Content Management System:</strong> Easily manage and update your portfolio with a user-friendly CMS, allowing you to keep your content fresh and relevant.
            </li>
            <li>
              <strong>SEO-Friendly Design:</strong> Optimize your portfolio for search engines to increase visibility and attract more opportunities.
            </li>
            <li>
              <strong>Social Media Integration:</strong> Connect your portfolio with your social media profiles and professional networks to expand your reach and connect with your audience.
            </li>
          </ul>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-center text-[#5046e6] mb-6">
            Benefits of Using ShowcaseHub.tech
          </h2>
          <p className="text-lg mb-8">
            ShowcaseHub.tech offers a range of benefits to help you create an impactful online presence. By leveraging our platform, you can:
          </p>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li>Present your work in a professional and visually appealing manner.</li>
            <li>Customize your portfolio to align with your personal or business brand.</li>
            <li>Increase your chances of being noticed by potential clients and employers.</li>
            <li>Manage your portfolio effortlessly with our intuitive tools.</li>
            <li>Benefit from our responsive design to ensure your portfolio looks great on any device.</li>
          </ul>
        </div>

        {/* Download and Interview Questions */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-center text-[#5046e6] mb-6">
            Download eBooks and Interview Questions
          </h2>
          <p className="text-lg mb-8">
            Explore our collection of eBooks and interview questions designed to help you excel in your career. Download them for free and get valuable insights and preparation material.
          </p>
          <div className="text-center">
          
            <br />
            <a href="showcasehub.tech" className="inline-block bg-[#5046e6] text-white py-2 px-4 rounded-lg hover:bg-[#3d3b9f] transition-colors">
              Visit site
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Showcasehub;
