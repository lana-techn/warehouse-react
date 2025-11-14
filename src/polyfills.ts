// Polyfill untuk gl-matrix dan quagga
declare global {
  var glMatrixArrayType: typeof Float32Array;
}

if (typeof window !== 'undefined') {
  (window as any).glMatrixArrayType = Float32Array;
}

// Ensure it's available before any module loading
if (typeof globalThis !== 'undefined') {
  (globalThis as any).glMatrixArrayType = Float32Array;
}
