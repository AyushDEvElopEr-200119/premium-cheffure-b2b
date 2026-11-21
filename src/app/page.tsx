import { BookNowTab, Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Fleet } from "@/components/Fleet";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { Routes } from "@/components/Routes";
import { Business, Corporate } from "@/components/Corporate";
import { AppPromo, Blog } from "@/components/AppAndBlog";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <BookNowTab />
      <main>
        <Hero />
        <Fleet />
        <Services />
        <HowItWorks />
        <Routes />
        <Corporate />
        <Business />
        <AppPromo />
        <Blog />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
