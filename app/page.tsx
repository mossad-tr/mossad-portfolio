import Navbar from "@/components/navbar";
import Header from "@/components/header";
import About from "@/components/about";
import Expertise from "@/components/expertise";
import Experience from "@/components/experience";
import Tools from "@/components/tools";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <Header />
      <About />
      <Expertise />
      <Experience />
      <Tools />
      <Contact />
      <Footer />
    </main>
  );
}