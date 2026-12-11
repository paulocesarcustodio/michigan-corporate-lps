import { ExecutiveNavbar } from '../components/executive-navbar';
import { LandingSections, Footer } from '../components/landing-sections';
import { HeroDescription } from '../components/hero-description';
import { HeroActions } from '../components/hero-actions';
import { TeaserVideo } from '../components/teaser-video';
import { ReadingProgress } from '../components/site-interactions';
import { CredentialsStats } from '../components/credentials-stats';
import { HeroAtmosphere, HeroTitle } from '../components/visual-experience';

export default function Home() {
  return (
    <>
      <ReadingProgress />
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <ExecutiveNavbar />
      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-image">
            <img
              src="/assets/giovanni-hero-oficial.webp"
              alt="Giovanni Begossi, El Professor da Oratória"
              width="1600"
              height="2400"
              fetchPriority="high"
            />
          </div>
          <HeroAtmosphere />
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="hero-launch">
                <p className="hero-launch-date">
                  <span>LANÇAMENTO</span>
                  <time dateTime="2026-09-22">22 SET 2026</time>
                </p>
                <p className="hero-launch-event">Share Conference</p>
              </div>
              <HeroTitle />
              <HeroDescription />
              <HeroActions />
              <div className="hero-note">
                <span>Para RH e T&D. Feito para desenvolver líderes.</span>
              </div>
            </div>
            <div className="photo-caption">
              <span>COMUNICAÇÃO EXECUTIVA EM INGLÊS</span>
              <strong>
                Sua autoridade.
                <br />
                <em>Em qualquer idioma.</em>
              </strong>
            </div>
          </div>
        </section>
        <section
          className="teaser-section light-section"
          id="video"
          aria-label="Conheça a experiência"
        >
          <div className="container">
            <TeaserVideo
              src="https://xznpi5kty6x3k52y.public.blob.vercel-storage.com/videos/michigan-el-professor-manifesto-desktop-v2.mp4"
              mobileSrc="https://xznpi5kty6x3k52y.public.blob.vercel-storage.com/videos/michigan-el-professor-manifesto-mobile-v2.mp4"
            />
          </div>
        </section>
        <CredentialsStats />
        <LandingSections />
      </main>
      <Footer />
    </>
  );
}
