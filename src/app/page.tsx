import Experience from './components/Experience';
import Hero from './components/Hero'
import Projects from './components/Projects';

const Home = () => {
  return (
    <main className='min-h-screen'>
      <Hero/>
      <Experience/>
      <Projects/>
    </main>
  );
}

export default Home