declare module 'quagga' {
  interface QuaggaConfig {
    inputStream: {
      name: string;
      type: string;
      target: HTMLElement;
      constraints: {
        width: number;
        height: number;
        facingMode: string;
      };
    };
    locator: {
      patchSize: string;
      halfSample: boolean;
    };
    numOfWorkers: number;
    frequency: number;
    decoder: {
      readers: string[];
    };
    locate: boolean;
  }

  interface CodeResult {
    code: string;
    format: string;
  }

  interface DetectionResult {
    codeResult: CodeResult;
  }

  export function init(config: QuaggaConfig, callback: (err: any) => void): void;
  export function start(): void;
  export function stop(): void;
  export function onDetected(callback: (result: DetectionResult) => void): void;
}
