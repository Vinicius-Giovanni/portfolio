import NavBar from './components/NavBar'; // mantenha o nome exato do seu arquivo atual
import Hero from './components/Hero';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
      </main>
      <FloatingActions />
    </>
  );
}
