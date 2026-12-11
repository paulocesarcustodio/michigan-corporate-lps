import AnimatedTitle from '../../components/AnimatedTitle';
import Header from '../../components/Header';
import NavbarEffects from '../../components/NavbarEffects';
import { EventClockProvider } from '../../components/EventClock';
import Calculator from '../../components/Calculator';
import Premises from '../../components/Premises';
import WebinarSection from '../../components/WebinarSection';
import Footer from '../../components/Footer';
import CalculatorHeroBackground from '../../components/CalculatorHeroBackground';

const webinarUrl = 'https://webinar.michiganidiomas.com.br/?utm_source=calculadora&utm_medium=referral&utm_campaign=webinar-budget#inscricao';

export default function Page() {
  return (
    <EventClockProvider>
      <Header registrationHref={webinarUrl} />
      <NavbarEffects />
      <main id="topo" tabIndex={-1}>
        <div className="calculator-scene">
          <section className="hero calculator-hero" aria-labelledby="calculator-hero-title">
            <CalculatorHeroBackground />
            <div className="wrap">
              <div className="hero-introduction">
                <p className="eyebrow">Calculadora de desperdício</p>
                <AnimatedTitle as="h1" eager id="calculator-hero-title">Quanto do seu budget de inglês <span className="serif">vira resultado?</span></AnimatedTitle>
                <p className="lead">Simule seu programa de idiomas e veja quanto se perde hoje com evasão e com conteúdo que não chega ao trabalho - e o quanto é possível recuperar com um programa personalizado.</p>
              </div>
            </div>
          </section>
          <Calculator />
        </div>
        <Premises />
        <WebinarSection />
      </main>
      <Footer />
    </EventClockProvider>
  );
}
