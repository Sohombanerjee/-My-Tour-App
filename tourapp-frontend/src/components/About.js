import "./About.css";


const About = () => {
  return (
    <div className="about-section">
      <div className="about-content">
        <h1>About Banerjee Tourism</h1>
        <p>
          Welcome to <strong>Banerjee Tourism</strong>, your gateway to exploring the land of culture, heritage, and natural beauty. 
          From the misty hills of Darjeeling to the tranquil mangroves of the Sundarbans, West Bengal is a paradise for travelers.
        </p>
        <p>
          Discover the rich history of Kolkata, the colonial charm of Murshidabad, and the mesmerizing beaches of Digha and Mandarmani. 
          Our mission is to help you experience the beauty of Bengal like never before.
        </p>
        <h2>Why Visit Banerjee Tourism?</h2>
        <ul>
          <li> <strong>Heritage & Culture:</strong> Visit Victoria Memorial, Howrah Bridge, and Shantiniketan.</li>
          <li> <strong>Nature & Adventure:</strong> Trek in the Himalayas, explore Sunderbans, or relax in the tea gardens.</li>
          <li> <strong>Delicious Cuisine:</strong> Taste authentic Bengali dishes like Rosogolla, Mishti Doi, and Fish Curry.</li>
        </ul>
        <div className="contact-container">
          <h2>Contact Us</h2>
          <p><strong>📞 Phone:</strong> +91 6289743560</p>
          <p><strong>✉ Email:</strong> sohombanerjee041@gmail.com</p>
        </div>
      </div>
      
      <div className="about-image">
        <img src="/logo.png" alt="Banerjee Tourism" />
      </div>
    </div>
  );
};

export default About;
