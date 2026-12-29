import Navbar from './components/NavBar';
import Hero from './components/Hero';

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <div style={{height: '120dvh'}} aria-hidden='true'/>
    </main>
  );
}
