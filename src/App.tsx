import CardContainer from "./components/CardContainer";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen w-full bg-pure-black text-white">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <CardContainer />
      </main>
    </div>
  );
}

export default App;
