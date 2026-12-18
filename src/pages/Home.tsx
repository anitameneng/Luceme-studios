import { GalleryItem, ServiceOffering } from '../data/galleryData';
import { EstimateResult, EstimatorInput } from '../types/luceme';
import { Estimator } from '../components/Estimator';
import { Gallery } from '../components/Gallery';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';

interface HomeProps {
  estimatorInput: EstimatorInput;
  estimateResult: EstimateResult;
  inspirationBanner: string | null;
  onDismissInspirationBanner: () => void;
  onChangeEstimatorInput: (
    updater: (prev: EstimatorInput) => EstimatorInput
  ) => void;
  onUseInspiration: (item: GalleryItem) => void;
  onSelectService: (service: ServiceOffering) => void;
  onRequestQuotation: () => void;
}

export function Home({
  estimatorInput,
  estimateResult,
  inspirationBanner,
  onDismissInspirationBanner,
  onChangeEstimatorInput,
  onUseInspiration,
  onSelectService,
  onRequestQuotation,
}: HomeProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      <Hero
        onScrollToEstimator={() => scrollToSection('estimator')}
        onScrollToPortfolio={() => scrollToSection('portfolio')}
      />

      <Gallery onUseInspiration={onUseInspiration} />

      <Services onSelectService={onSelectService} />

      <Estimator
        input={estimatorInput}
        estimate={estimateResult}
        inspirationBanner={inspirationBanner}
        onDismissInspirationBanner={onDismissInspirationBanner}
        onChangeInput={onChangeEstimatorInput}
        onRequestQuotation={onRequestQuotation}
      />
    </main>
  );
}
