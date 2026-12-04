export {};

declare global {
  interface Window {
    goatcounter: {
      count: (options: { path: string }) => void;
    };
  }
}
