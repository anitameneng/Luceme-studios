import { useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { GalleryItem, ServiceOffering } from './data/galleryData';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import {
  ConfiguredEstimatePayload,
  EstimatorInput,
  PageRoute,
} from './types/luceme';
import { recordEstimateCompleted } from './utils/analytics';
import {
  calculateEstimate,
  generateEstimateReference,
} from './utils/calculateEstimate';

const INITIAL_ESTIMATOR_INPUT: EstimatorInput = {
  eventType: 'Wedding',
  eventDate: '',
  venueName: '',
  venueCity: '',
  guestCount: '',
  sizeMode: 'custom',
  sizeTier: 'medium',
  customAreaSqFt: '300',
  ceilingHeightFt: '',
  venueEnvironment: 'Indoor',
  measurementConfidence: 'Approximate',
  selectedLighting: ['led_uplighting', 'fairy_string'],
  chandelierUnits: 1,
  complexity: 'Standard',
  includeInstallation: true,
  includeDismantling: true,
  includeDelivery: true,
  deliveryZone: 'local',
  includeCustomizedDecoration: false,
  venuePhoto: null,
};

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [estimatorInput, setEstimatorInput] = useState<EstimatorInput>(
    INITIAL_ESTIMATOR_INPUT
  );
  const [estimateRef] = useState<string>(() => generateEstimateReference());
  const [configuredEstimate, setConfiguredEstimate] =
    useState<ConfiguredEstimatePayload | null>(null);
  const [inspirationBanner, setInspirationBanner] = useState<string | null>(null);

  const estimateResult = useMemo(
    () => calculateEstimate(estimatorInput, estimateRef),
    [estimatorInput, estimateRef]
  );

  const navigateTo = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleUseInspiration = (item: GalleryItem) => {
    const preset = item.inspirationPreset;
    setEstimatorInput((prev) => ({
      ...prev,
      eventType: preset.eventType,
      venueEnvironment: preset.venueEnvironment,
      selectedLighting: Array.from(new Set(preset.lightingStyles)),
      complexity: preset.complexity,
      sizeMode: 'category',
      sizeTier: preset.recommendedSizeTier,
    }));
    setInspirationBanner(
      `Applied "${item.title}" inspiration (${preset.eventType} · ${preset.complexity} package). Adjust dimensions or lighting options below.`
    );
    navigateTo('home', 'estimator');
  };

  const handleSelectService = (service: ServiceOffering) => {
    setEstimatorInput((prev) => ({
      ...prev,
      eventType: service.presetEventType,
      selectedLighting: Array.from(new Set(service.presetLighting)),
      venueEnvironment:
        service.presetEventType === 'Outdoor Event' ? 'Outdoor' : prev.venueEnvironment,
    }));
    setInspirationBanner(
      `Pre-selected "${service.title}" in the quotation estimator. Adjust event details and venue dimensions below.`
    );
    navigateTo('home', 'estimator');
  };

  const handleRequestQuotation = () => {
    recordEstimateCompleted();
    setConfiguredEstimate({
      input: estimatorInput,
      estimate: estimateResult,
      configuredAtIso: new Date().toISOString(),
    });
    navigateTo('contact');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0E] text-[#F5F2EB]">
      <Header activePage={activePage} onNavigate={navigateTo} />

      <div className="flex-1">
        {activePage === 'home' ? (
          <Home
            estimatorInput={estimatorInput}
            estimateResult={estimateResult}
            inspirationBanner={inspirationBanner}
            onDismissInspirationBanner={() => setInspirationBanner(null)}
            onChangeEstimatorInput={setEstimatorInput}
            onUseInspiration={handleUseInspiration}
            onSelectService={handleSelectService}
            onRequestQuotation={handleRequestQuotation}
          />
        ) : (
          <Contact
            configuredEstimate={configuredEstimate}
            onBackToHome={(sectionId) => navigateTo('home', sectionId)}
            onClearEstimateAttachment={() => setConfiguredEstimate(null)}
          />
        )}
      </div>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
