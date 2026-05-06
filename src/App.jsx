import Navbar from '@/components/navbar';
import Hero01 from '@/components/hero';
import Banner01 from '@/components/banner';
import Feature01 from '@/components/features';
import Testimonials from '@/components/testimonials';

import Contact01 from '@/components/contact';
import Footer01 from '@/components/footer';

export default function App() {
  return (
    <div className="bg-white text-gray-900">
      <Banner01 />
      <Navbar />

      <Hero01 />

      <Feature01 />

      <Testimonials />

      <Contact01 />

      <Footer01 />
    </div>
  );
}
