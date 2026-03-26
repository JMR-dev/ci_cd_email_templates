declare module "node:fs/promises" {
  export function mkdir(
    path: string,
    options?: {
      recursive?: boolean;
    }
  ): Promise<string | undefined>;

  export function writeFile(
    file: string,
    data: string,
    encoding?: string
  ): Promise<void>;
}

declare module "node:path" {
  export function resolve(...paths: string[]): string;
}

declare const process: {
  cwd(): string;
  env: Record<string, string | undefined>;
  stdout: {
    write(chunk: string): boolean;
  };
};
