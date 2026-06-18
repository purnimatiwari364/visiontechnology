import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Clients from "./components/Clients";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import Counter from "./components/Counter";
import WhatsappButton from "./components/WhatsAppButton";

function App() {
  return (
  <>
     
  <Navbar />
  <Hero />
  <Counter/>
  <About />
  <Services />
  <WhyChooseUs />
  <Clients />
  <Testimonials />
  <ContactUs />
  <WhatsappButton/>
   <Footer />

  </>
  );
}

export default App;