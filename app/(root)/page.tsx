import Hero from '@/components/landingPageComponents/Hero';
import ComprehensiveLearning from '@/components/landingPageComponents/ComprehensiveLearning';
import HowItWorks from '@/components/landingPageComponents/HowItWorks';
import WhyChooseLextorah from '@/components/landingPageComponents/WhyChooseLextorah';
import WhoItsFor from '@/components/landingPageComponents/WhoItsFor';
import Testimonials from '@/components/landingPageComponents/Testimonials';
import CallToAction from '@/components/landingPageComponents/CallToAction';

// Simulate async data fetching
async function getData() {
  // This delay simulates fetching data from an API
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return { message: 'Data loaded!' };
}

export default async function Home() {
  const data = await getData();

  return (
    <section>
      <Hero />
      <ComprehensiveLearning />
      <HowItWorks />
      <WhyChooseLextorah />
      <WhoItsFor />
      <Testimonials />
      <CallToAction />
    </section>
  );
}
