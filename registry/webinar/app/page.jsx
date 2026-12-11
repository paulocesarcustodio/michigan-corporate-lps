import RuntimeEffects from "../components/RuntimeEffects";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Evidence from "../components/Evidence";
import Audience from "../components/Audience";
import Agenda from "../components/Agenda";
import Speaker from "../components/Speaker";
import VideoTestimonials from "../components/VideoTestimonials";
import Registration from "../components/Registration";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <RuntimeEffects />
      <Header />
      <main id="topo">
        <Hero />
        <Evidence />
        <Audience />
        <Agenda />
        <Speaker />
        <VideoTestimonials />
        <Registration />
      </main>
      <Footer />
    </>
  );
}
