import "@/App.css";
import { Toaster } from "./components/ui/sonner";
import { Nav } from "./components/site/Nav";
import { Hero } from "./components/site/Hero";
import { Stats } from "./components/site/Stats";
import { Profiles } from "./components/site/Profiles";
import { Founder } from "./components/site/Founder";
import { Websites } from "./components/site/Websites";
import { Services } from "./components/site/Services";
import { Apps } from "./components/site/Apps";
import { WebApps } from "./components/site/WebApps";
import { Contact } from "./components/site/Contact";

function App() {
  return (
    <div className="site">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Profiles />
        <Founder />
        <Websites />
        <Services />
        <Apps />
        <WebApps />
        <Contact />
      </main>
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}

export default App;
