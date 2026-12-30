declare module '*/Spaces365Hero.jsx' {
  import type { ComponentType } from 'react';
  const Spaces365Hero: ComponentType<{
    onBook?: (e: Event) => void;
    onOverview?: (e: Event) => void;
    assetBase?: string;
  }>;
  export default Spaces365Hero;
}
