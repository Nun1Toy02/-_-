import { useCallback, useState } from 'react';
import { BrowserRouter, matchPath, Navigate } from 'react-router-dom';
import { MobileViewport } from '@/components/MobileViewport';
import { SplashOverlay } from '@/components/SplashOverlay';
import { StackNavigator } from '@/components/StackNavigator';
import { AllDocumentsScreen } from '@/screens/AllDocumentsScreen';
import { DocumentDetailScreen } from '@/screens/DocumentDetailScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { PinScreen } from '@/screens/PinScreen';

function renderRoute(pathname: string) {
  if (pathname === '/') {
    return <PinScreen />;
  }
  if (pathname === '/home') {
    return <HomeScreen />;
  }
  if (pathname === '/documents-list') {
    return <AllDocumentsScreen />;
  }
  const docMatch = matchPath('/documents/:id', pathname);
  if (docMatch?.params.id) {
    return <DocumentDetailScreen documentId={docMatch.params.id} />;
  }
  return <Navigate to="/" replace />;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <BrowserRouter>
      <MobileViewport>
        <StackNavigator renderRoute={renderRoute} />
        {showSplash ? <SplashOverlay onComplete={handleSplashComplete} /> : null}
      </MobileViewport>
    </BrowserRouter>
  );
}
