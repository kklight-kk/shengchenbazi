import HeroSection from '@/components/home/HeroSection';
import InputForm from '@/components/home/InputForm';
import FeatureCards from '@/components/home/FeatureCards';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <InputForm />
        <FeatureCards />
      </main>
      <Footer />
    </div>
  );
}
