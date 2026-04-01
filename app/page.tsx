// app/page.tsx
import Sidebar from "./components/Sidebar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Tools from "./sections/Tools";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "var(--color-dash-bg)" }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: "260px" }}>
        <section id="home"><Hero /></section>
        <section id="projects"><Projects /></section>
        <section id="services"><Services /></section>
        <section id="tools"><Tools /></section>
        <section id="contact"><Contact /></section>
      </main>
    </div>
  );
}