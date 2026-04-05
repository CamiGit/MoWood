import Header from './components/Header/Header';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection/GallerySection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App = () => (
  <>
    <Header />
    <main>
      <section id="home"><HeroSection /></section>
      <section id="projects"><GallerySection /></section>
      <section id="about"><AboutSection /></section>
      <section id="contact"><ContactSection /></section>
    </main>
    <Footer />
    <WhatsAppButton />
  </>
);

export default App;
