declare module "google-news-url-decoder" {
  export type DecodeResult = {
    status: boolean;
    decoded_url?: string;
    message?: string;
  };

  export class GoogleDecoder {
    constructor(proxy?: string | null);
    decode(sourceUrl: string): Promise<DecodeResult>;
  }
}
