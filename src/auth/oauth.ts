import { Request, Response } from 'express';

export interface OAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  authorizationEndpoint: string;
  tokenEndpoint: string;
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
