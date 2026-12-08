import { useCallback, useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ServiceScopeModal } from './components/ServiceScopeModal';
import { PageId, ProjectItem, ServiceOffering } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

interface NavigationOptions {
  scrollToBooking?: boolean;
  prefillCategory?: string;
  prefillBudget?: string;
}

const VALID_PAGES: PageId[] = ['home', 'portfolio', 'services', 'about-me', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceOffering | null>(null);
  const [contactState, setContactState] = useState<NavigationOptions>({});

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, options?: NavigationOptions) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;

    if (page === 'contact') {
      setContactState(options || {});
      if (!options?.scrollToBooking) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setContactState({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBookSimilarProject = (project: ProjectItem) => {
    setSelectedProject(null);
    const category = project.categories.includes('shopify')
      ? 'Shopify Store'
      : project.categories.includes('wordpress')
      ? 'WordPress Website'
      : 'Custom Front-End';
    handleNavigate('contact', { prefillCategory: category });
  };

  const handleRequestService = (service: ServiceOffering) => {
    setSelectedService(null);
    handleNavigate('contact', { prefillCategory: service.contactCategory });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="w-full pt-20 flex-1 bg-surface">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenProject={setSelectedProject}
            onOpenService={setSelectedService}
          />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioPage
            onNavigate={handleNavigate}
            onOpenProject={setSelectedProject}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenService={setSelectedService}
          />
        )}
        {currentPage === 'about-me' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && (
          <ContactPage
            prefillCategory={contactState.prefillCategory}
            prefillBudget={contactState.prefillBudget}
            scrollToBooking={contactState.scrollToBooking}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={handleBookSimilarProject}
      />

      <ServiceScopeModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={handleRequestService}
      />
    </div>
  );
}
