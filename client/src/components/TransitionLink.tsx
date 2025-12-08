import { useCallback, createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'wouter';

interface TransitionContextType {
  isTransitioning: boolean;
  startTransition: (to: string) => void;
}

const TransitionContext = createContext<TransitionContextType>({
  isTransitioning: false,
  startTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

interface TransitionProviderProps {
  children: ReactNode;
}

export function TransitionProvider({ children }: TransitionProviderProps) {
  const [location, setLocation] = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingRoute, setPendingRoute] = useState<string | null>(null);
  const previousLocationRef = useRef(location);
  const isInternalNavRef = useRef(false);
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const startTransition = useCallback((to: string) => {
    if (isTransitioning || to === location) return;
    
    isInternalNavRef.current = true;
    setIsTransitioning(true);
    document.body.style.overflow = 'hidden';
    setPendingRoute(to);
  }, [isTransitioning, location]);

  useEffect(() => {
    if (location !== previousLocationRef.current && !isInternalNavRef.current) {
      setIsTransitioning(true);
      document.body.style.overflow = 'hidden';
      
      const t1 = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        setIsTransitioning(false);
        document.body.style.overflow = '';
        previousLocationRef.current = location;
      }, 400);
      
      timeoutsRef.current.push(t1);
    }
    
    if (!isInternalNavRef.current) {
      previousLocationRef.current = location;
    }
  }, [location]);

  useEffect(() => {
    if (!pendingRoute || !isTransitioning) return;

    clearTimeouts();

    const navigateTimer = setTimeout(() => {
      setLocation(pendingRoute);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      previousLocationRef.current = pendingRoute;
    }, 300);

    const completeTimer = setTimeout(() => {
      setIsTransitioning(false);
      document.body.style.overflow = '';
      setPendingRoute(null);
      isInternalNavRef.current = false;
    }, 600);

    timeoutsRef.current = [navigateTimer, completeTimer];

    return clearTimeouts;
  }, [pendingRoute, isTransitioning, setLocation, clearTimeouts]);

  useEffect(() => {
    return () => {
      clearTimeouts();
      document.body.style.overflow = '';
    };
  }, [clearTimeouts]);

  return (
    <TransitionContext.Provider value={{ isTransitioning, startTransition }}>
      {children}
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
}

export function TransitionLink({ href, children, className, 'data-testid': testId }: TransitionLinkProps) {
  const [location] = useLocation();
  const { startTransition, isTransitioning } = usePageTransition();

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    
    if (location === href || isTransitioning) return;
    
    startTransition(href);
  }, [href, location, startTransition, isTransitioning]);

  return (
    <a 
      href={href} 
      onClick={handleClick} 
      className={className}
      data-testid={testId}
    >
      {children}
    </a>
  );
}
