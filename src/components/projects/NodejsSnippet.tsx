import nodejsImage from '../../../public/image2.jpeg'; // Replace with actual image path

const NodejsSnippet = () => {
  return (
    <div className="py-16 bg-dark-900 text-white">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-center text-[#5046e6] mb-8">
          Node.js Snippet
        </h1>

       {/* Project Images */}
       <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            <img
              src={nodejsImage}
              alt="Node.js Snippet 1"
              className="w-1/3 h-auto max-w-xs object-cover rounded-lg shadow-lg"
            />
            <img
              src={nodejsImage}
              alt="Node.js Snippet 2"
              className="w-1/3 h-auto max-w-xs object-cover rounded-lg shadow-lg"
            />
            <img
              src={nodejsImage}
              alt="Node.js Snippet 3"
              className="w-1/3 h-auto max-w-xs object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Project Introduction */}
        <p className="text-lg mb-8">
          Node.js Snippet is a Visual Studio Code extension designed to streamline your development workflow. It provides a set of useful code snippets for Node.js, helping you write code faster and more efficiently. Whether you are a beginner or an experienced developer, this extension offers a range of snippets to enhance your coding experience.
        </p>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-center text-[#5046e6] mb-6">
            Key Features
          </h2>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li>
              <strong>Code Snippets:</strong> Access a variety of pre-defined snippets for common Node.js patterns and functions.
            </li>
            <li>
              <strong>Customizable:</strong> Easily customize snippets to suit your coding style and preferences.
            </li>
            <li>
              <strong>Time-Saving:</strong> Boost your productivity by reducing the time spent typing repetitive code.
            </li>
            <li>
              <strong>Easy Installation:</strong> Quick and straightforward installation via the Visual Studio Code marketplace.
            </li>
          </ul>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-center text-[#5046e6] mb-6">
            Benefits of Using Node.js Snippet
          </h2>
          <p className="text-lg mb-8">
            By using the Node.js Snippet extension, you can:
          </p>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li>Enhance your coding efficiency with ready-to-use snippets.</li>
            <li>Reduce the likelihood of errors with predefined, tested code patterns.</li>
            <li>Personalize your development environment with custom snippets.</li>
            <li>Save time and focus on building features rather than typing boilerplate code.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NodejsSnippet;
