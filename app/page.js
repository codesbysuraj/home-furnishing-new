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

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Collection />
      
      <Transformation />
      <Products/>
      <Bento/>
      <Blog />
      <Testimonial/>
      <FAQ />
      <Cta/>
      <Footer/>
    </div>
  );
}