export function loadProjectEnv(rootDir?: string): void;
export function isBrevoConfigured(env?: Record<string, string | undefined>): boolean;
export function resolveEmailLogoUrl(
  req: unknown,
  env?: Record<string, string | undefined>
): string | null;
export function sendBrevoSubmission(
  body: Record<string, unknown>,
  env?: Record<string, string | undefined>,
  options?: { logoUrl?: string | null }
): Promise<{ statusCode: number; body: Record<string, unknown> }>;
export function handleEmailApiRequest(req: unknown, res: unknown): Promise<void>;
