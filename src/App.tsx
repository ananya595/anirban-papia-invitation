import { useEffect, useState } from 'react';
import { shehnaiPlayer } from './audio/shehnaiPlayer';
import { AmbientPetals } from './components/AmbientPetals';
import { EnvelopeOpener } from './components/EnvelopeOpener';
import { PdfBooklet } from './components/PdfBooklet';
import { ScrollableInvitation } from './components/ScrollableInvitation';

export function App() {
  const isPdfMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('pdf') === '1';

  const [isOpened, setIsOpened] = useState(
    () =>
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('open') === '1'
  );

  useEffect(() => {
    if (isPdfMode) return;
    const onVisibilityChange = () => {
      shehnaiPlayer.handleVisibilityChange(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isPdfMode]);

  if (isPdfMode) {
    return <PdfBooklet />;
  }

  const handleOpened = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReplayEnvelope = () => {
    shehnaiPlayer.stop();
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <>
      <AmbientPetals />
      {isOpened ? (
        <ScrollableInvitation onReplayEnvelope={handleReplayEnvelope} />
      ) : (
        <EnvelopeOpener onOpened={handleOpened} />
      )}
      {/* Clean A4 booklet fallback for browser Ctrl+P print */}
      <div className="hidden print-only-booklet">
        <PdfBooklet />
      </div>
    </>
  );
}

export default App;
