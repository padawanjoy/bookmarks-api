import { Request, Response } from 'express';

export interface OAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  authorizationEndpoint: string;
  tokenEndpoint: string;
}

export interface TokenResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}

export function loadConfig(): OAuthConfig {
  return {
    clientId: process.env.OAUTH_CLIENT_ID ?? '',
    clientSecret: process.env.OAUTH_CLIENT_SECRET ?? '',
    redirectUri:
      process.env.OAUTH_REDIRECT_URI ?? 'http://localhost:3000/auth/callback',
    authorizationEndpoint: process.env.OAUTH_AUTHORIZE_URL ?? '',
    tokenEndpoint: process.env.OAUTH_TOKEN_URL ?? '',
  };
}

export function buildAuthorizeUrl(config: OAuthConfig, state: string): string {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    scope: 'profile',
    state,
  });
  return `${config.authorizationEndpoint}?${params.toString()}`;
}

export function startLogin(_req: Request, res: Response): void {
  const config = loadConfig();
  const state = 'static-demo-state';
  res.redirect(buildAuthorizeUrl(config, state));
}

export async function handleCallback(
  req: Request,
  res: Response,
): Promise<void> {
  const code = (req.query.code ?? '').toString();
  if (!code) {
    res.status(400).json({ error: 'Missing authorization code' });
    return;
  }
  // Exchanging the authorization code for tokens is not implemented yet.
  res.status(501).json({ error: 'OAuth callback not implemented' });
}
