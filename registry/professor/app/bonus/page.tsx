import type { Metadata } from 'next';
import { ContactForm } from '../../components/contact-form';

export const metadata: Metadata = {
  title: 'Bônus | Michigan × El Professor',
  description: 'Converse com os especialistas Michigan × El Professor.',
};

export default function BonusPage() {
  return (
    <main className="bonus-page">
      <div className="bonus-form-container">
        <header className="bonus-brand-header" aria-label="Parceiros do webinar">
          <img src="/assets/webinar/humanship.png" alt="Humanship" width={352} height={117} />
          <span className="brand-divider" aria-hidden="true" />
          <img src="/assets/webinar/el-professor.png" alt="El Professor da Oratória" width={372} height={178} />
          <span className="brand-divider" aria-hidden="true" />
          <img src="/assets/webinar/michigan.png" alt="Michigan" width={600} height={120} />
        </header>
        <ContactForm bonus />
      </div>
    </main>
  );
}
