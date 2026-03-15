import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero'
import Projects from './components/Projects';

const Home = () => {
  return (
    <main className='min-h-screen'>
      <Hero/>
      <Experience/>
      <Projects/>
      <Footer/>
    </main>
  );
}

export default Home