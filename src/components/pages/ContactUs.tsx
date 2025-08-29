import LinkTree from './LinkTree'; // Adjust the path based on where your LinkTree component is located

const ContactUs = () => {
  return (
    <section className="py-16 bg-dark-900 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center mb-8">Contact Us</h2>
        {/* <p className="text-center mb-12 text-gray-400">
          Have questions or need help? Fill out the form below to reach out to us.
        </p> */}
        <LinkTree />

      </div>
    </section>
  );
};

export default ContactUs;
