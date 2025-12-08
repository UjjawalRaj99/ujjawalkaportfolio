import { usePageTransition } from './TransitionLink';

export default function TransitionLayer() {
  const { isTransitioning } = usePageTransition();

  return (
    <div 
      className={`fixed inset-0 z-[100] pointer-events-none transition-opacity duration-200 ${
        isTransitioning ? 'opacity-100' : 'opacity-0'
      }`}
      data-testid="transition-layer"
      aria-hidden="true"
    >
      <div 
        className={`absolute inset-0 transition-all duration-500 ease-out ${
          isTransitioning 
            ? 'translate-x-0 opacity-100' 
            : 'translate-x-full opacity-0'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgba(255,0,200,0.15), rgba(0,229,255,0.15))',
        }}
      />
      
      <div 
        className={`absolute inset-0 transition-opacity duration-300 ${
          isTransitioning ? 'opacity-80' : 'opacity-0'
        }`}
        style={{
          background: 'var(--bg)',
        }}
      />
      
      <div 
        className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-400 ${
          isTransitioning 
            ? 'translate-x-0 opacity-100' 
            : '-translate-x-4 opacity-0'
        }`}
        style={{
          background: 'linear-gradient(to bottom, var(--neon-pink), var(--neon-cyan))',
          boxShadow: '0 0 30px var(--neon-pink), 0 0 60px var(--neon-cyan)',
        }}
      />

      {isTransitioning && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: 'var(--neon-pink)', borderTopColor: 'transparent' }}
          />
        </div>
      )}
    </div>
  );
}
