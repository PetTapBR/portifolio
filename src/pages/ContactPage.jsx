import { useLanguage } from "../context/LanguageContext";
import { getPortfolioData } from "../data/portfolioData";
import { getWhatsAppUrlForPath } from "../utils/whatsapp";

function ContactPage() {
  const { language } = useLanguage();
  const { contactPage } = getPortfolioData(language);
  const whatsappUrl = getWhatsAppUrlForPath("/contato", language);

  return (
    <section className="case-section page-header">
      <div className="section-head">
        <p>{contactPage.label}</p>
        <h3>{contactPage.title}</h3>
      </div>
      <p className="case-text">{contactPage.description}</p>
      <p className="profile-location">{contactPage.location}</p>
      <p className="case-text">{contactPage.languages}</p>
      <div className="contact-page-actions">
        <a className="btn btn-primary" href="mailto:rodrigomramos18@gmail.com">
          rodrigomramos18@gmail.com
        </a>
        <a className="btn btn-ghost" href={whatsappUrl} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <a className="btn btn-ghost" href="https://www.linkedin.com/in/rodrigo-ramos-048383b4/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn btn-ghost" href={contactPage.cvUrl} download>{contactPage.cvLabel}</a>
      </div>
      <p className="case-text">+34 661 25 92 31</p>
    </section>
  );
}

export default ContactPage;
