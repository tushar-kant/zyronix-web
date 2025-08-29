import React from 'react';
import { useState, ChangeEvent, MouseEvent } from 'react';

// Define the Message type
interface Message {
  text: string;
  sender: 'user' | 'bot';
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState<string>('');
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleUserInput = (e: ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  const handleSendMessage = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (userInput.trim()) {
      setMessages([...messages, { text: userInput, sender: 'user' }]);
      setUserInput(''); // Clear the input field after sending
      respondToUser(userInput);
    }
  };

  const respondToUser = (input: string) => {
    let response: string;
    switch (input.toLowerCase()) {
      case 'what tech solutions do you offer?':
        response = 'At Zyronix Innovations, we provide software development, SaaS products, and maintenance services.';
        break;
      case 'how can I get in touch with your support team?':
        response = 'You can reach our support team at support@zyronix.com or use our contact form on the website.';
        break;
      case 'tell me about your SaaS products.':
        response = 'Our SaaS products include CRM solutions, project management tools, and custom enterprise solutions.';
        break;
      case 'do you offer any tech consulting services?':
        response = 'Yes, we offer tech consulting services to help businesses optimize their technology strategies.';
        break;
      default:
        response = 'I’m not sure about that. Can you please specify your question?';
        break;
    }
    setMessages([...messages, { text: response, sender: 'bot' }]);
  };

  // Function to get 1 random suggested question
  const getRandomQuestions = (questions: string[]) => {
    const shuffled = questions.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 1);
  };

  const updateSuggestedQuestions = () => {
    const allQuestions = [
      'What tech solutions do you offer?',
      'How can I get in touch with your support team?',
      'Tell me about your SaaS products.',
      'Do you offer any tech consulting services?',
      'What are your maintenance services?',
      'Can you explain your software development process?',
      'How can I request a demo of your products?'
    ];
    setSuggestedQuestions(getRandomQuestions(allQuestions));
  };

  // Update the suggested questions when the chat is opened
  React.useEffect(() => {
    if (isOpen) {
      updateSuggestedQuestions();
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-4 right-4">
      <button
        onClick={toggleChat}
        className="bg-blue-700 text-white p-4 rounded-full shadow-lg focus:outline-none"
      >
        💬
      </button>

      {isOpen && (
        <div className="mt-2 bg-gray-900 text-white p-6 rounded-lg shadow-lg max-w-sm w-full">
          <h4 className="text-xl font-semibold mb-2">Chat with us</h4>
          <div className="chat-box h-64 overflow-y-auto mb-2">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col mb-4">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setMessages([...messages, { text: question, sender: 'user' }]);
                  respondToUser(question);
                }}
                className="bg-blue-600 text-white p-2 mb-2 rounded-lg shadow-md hover:bg-blue-500 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
          <div className="input-group flex">
            <input
              type="text"
              value={userInput}
              onChange={handleUserInput}
              placeholder="Type your message..."
              className="flex-1 p-2 border rounded-l-lg border-gray-600 bg-gray-800 text-white"
            />
            <button
              onClick={handleSendMessage}
              className="bg-blue-600 text-white p-2 rounded-r-lg hover:bg-blue-500 transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
