/// <reference types="vite/client" />

/** Jahr des Builds, gesetzt in vite.config.ts */
declare const __BUILD_YEAR__: number;

declare module '*.mdx' {
  import { ComponentType } from 'react';
  const Component: ComponentType;
  export default Component;
}

declare module '*&as=picture' {
  const image: import('./components/Picture').PictureSource;
  export default image;
}

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}
