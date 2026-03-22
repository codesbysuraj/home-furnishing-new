import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Collection from "@/components/Collection";
import Blog from "@/components/Blogs";
import FAQ from "@/components/FAQ";
import Cta from "@/components/CTA";
import Footer from "@/components/Footer";
import Transformation from "@/components/Transformation";
import Testimonial from "@/components/Testimonial";
import Products from "@/components/Products";
import Bento from "@/components/Bento";
import Gallery from "@/components/Gallery";
import OurClients from "@/components/OurClients";
import USP from "@/components/USP";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <USP />
      <Collection />

      <Transformation />
      <Products/>
      <Bento/>
      <Blog />
      <Testimonial/>
      <OurClients/>
      <FAQ />
      <Gallery/>
      <Cta/>
      <Footer/>
    </div>
  );
}