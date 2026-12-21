import { PageId } from './types';
import { BUSINESS_CATEGORY_LABELS, SERVICES_DATA } from './data/companyData';

export const getPageMetadata = (page: PageId): { title: string; description: string } => {
  const service = SERVICES_DATA[page];
  if (service) {
    const categoryName = BUSINESS_CATEGORY_LABELS[service.category];
    return {
      title: `${service.title} | ${categoryName} – Arrowspace Technology`,
      description: service.summary,
    };
  }

  switch (page) {
    case 'about':
      return {
        title: 'About Arrowspace Technology | AI & Software Technology Company',
        description:
          'Learn about Arrowspace Technology—an AI and software technology company headquartered in Land O’ Lakes, Florida with a Global Delivery & Engineering Center in Salem, India.',
      };
    case 'quote':
      return {
        title: 'Request a Project Quote | Arrowspace Technology',
        description:
          'Submit project requirements for AI & Software Consulting Services, Construction – Rebar Detailing & Estimation, or Property Title Services to receive a scoped quote.',
      };
    case 'contact':
      return {
        title: 'Contact Us | Arrowspace Technology',
        description:
          'Contact Arrowspace Technology headquarters in Land O’ Lakes, Florida (+1 (813) 810-1331) or our Salem, India engineering and delivery center.',
      };
    case 'privacy-policy':
      return {
        title: 'Privacy Policy | Arrowspace Technology',
        description:
          'Review how Arrowspace Technology handles business contact information, inquiry files, and data confidentiality.',
      };
    case 'terms':
      return {
        title: 'Terms & Conditions | Arrowspace Technology',
        description:
          'Review terms of engagement and service scope guidelines for Arrowspace Technology services.',
      };
    default:
      return {
        title: 'Arrowspace Technology | AI & Software Consulting Services, Rebar Detailing & Title Services',
        description:
          'Arrowspace Technology is an AI and software technology company providing AI & Software Consulting Services, Construction – Rebar Detailing & Estimation, and Property Title Services.',
      };
  }
};

