import About from "@/components/home/About";
import Banner from "@/components/home/Banner";
import FAQ from "@/components/home/FAQ";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import Container from "@/components/shared/Container";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Banner></Banner>
      <Container>
        <About></About>
        <Services></Services>
        <Testimonials></Testimonials>
        <FAQ></FAQ>
      </Container>
    </>
  );
}
