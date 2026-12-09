import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Leadership from '@/components/sections/Leadership';
import Companies from '@/components/sections/Companies';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Delivered from '@/components/sections/Delivered';
import Testimonials from '@/components/sections/Testimonials';
import Collaborations from '@/components/sections/Collaborations';
import Enquiry from '@/components/sections/Enquiry';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Leadership />
      <Companies />
      <FeaturedProjects />
      <Delivered />
      <Testimonials />
      <Collaborations />
      <Enquiry />
    </>
  );
}
