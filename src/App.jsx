import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Reviews from './components/Reviews';
import Timeline from './components/Timeline';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Reviews />
        <Timeline />
      </main>
      <FloatingActions />
    </>
  );
}
