import img1 from "../../../public/image2.jpeg";

const AboutUs = () => {
  return (
    <section className="bg-dark text-white py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#5046e6] mb-8">
          About Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* About Us Text */}
          <div>
            <p className="text-lg leading-relaxed mb-4">
              Welcome to <span className="font-semibold">Zyronix Innovations</span>, where creativity meets technology. We are a passionate team of tech enthusiasts dedicated to providing innovative solutions that empower businesses to succeed in the digital age.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              At Zyronix, we believe in pushing the boundaries of what's possible. Whether it's web development, SaaS products, or cutting-edge tech solutions, we are here to turn your ideas into reality.
            </p>
            <p className="text-lg leading-relaxed">
              Our mission is to deliver top-notch, scalable, and reliable products that meet the unique needs of each of our clients. We pride ourselves on our commitment to quality and our relentless pursuit of excellence.
            </p>
          </div>

          {/* Image or Additional Content */}
          <div className="flex justify-center">
            <img
              src={img1} // Replace this with an actual image URL
              alt="About Us"
              className="rounded-lg shadow-lg w-full md:w-3/4 lg:w-2/3 xl:w-1/2 max-w-full h-auto"
            />
          </div>
        </div>

        {/* Our Values Section */}
        <div className="mt-12">
          <h3 className="text-3xl font-semibold text-center text-[#5046e6] mb-6">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-2xl font-bold mb-4">Innovation</h4>
              <p>
                We thrive on creativity and innovation, constantly exploring new ways to improve and stay ahead in the tech industry.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-2xl font-bold mb-4">Integrity</h4>
              <p>
                We believe in honesty, transparency, and integrity in all our dealings. Our clients trust us to deliver on our promises.
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-2xl font-bold mb-4">Excellence</h4>
              <p>
                We strive for excellence in everything we do, from our products to our customer service, ensuring the highest standards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
