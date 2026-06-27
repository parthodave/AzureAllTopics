import { Injectable, signal } from '@angular/core';

/**
 * AZ-204 Topic: Azure Authentication & Authorization
 * 
 * Modern Azure authentication uses:
 * 1. Microsoft Entra ID (formerly Azure AD) - Identity provider
 * 2. OAuth 2.0 & OpenID Connect - Standard protocols
 * 3. MSAL (Microsoft Authentication Library) - Client library
 * 4. Managed Identities - For Azure resources (no credentials needed)
 * 
 * Key Concepts:
 * - Authentication: Verify who you are (identity)
 * - Authorization: Determine what you can access (permissions)
 * - Tokens: JWT tokens used for API authentication
 * - Scopes: Define what permissions the app requests
 * - Consent: User grants app permission to access their data
 * 
 * Authentication flows:
 * - Authorization Code Flow: For web apps (recommended for SPAs)
 * - Client Credentials: For service-to-service (no user involved)
 * - Device Code: For devices without browser
 * - Resource Owner Password: For legacy apps (not recommended)
 * 
 * Best practices:
 * - Use MSAL for authentication
 * - Store tokens securely (never in localStorage in production)
 * - Use refresh tokens for long-lived sessions
 * - Implement token refresh before expiration
 * - Use scopes to request minimal permissions
 */
@Injectable({
  providedIn: 'root'
})
export class AzureAuthService {
  // Simulated state management
  isAuthenticated = signal(false);
  currentUser = signal<{ name: string; email: string; id: string } | null>(null);
  accessToken = signal<string | null>(null);

  /**
   * Configuration for Entra ID authentication
   * In real app, get these from environment configuration
   */
  private readonly config = {
    tenantId: 'YOUR_TENANT_ID',
    clientId: 'YOUR_CLIENT_ID',
    redirectUri: 'http://localhost:4200/auth-callback',
    scopes: ['https://graph.microsoft.com/.default'], // Microsoft Graph API scope
  };

  /**
   * Initialize authentication (in real app, use MSAL)
   * For this example, we'll show the concept
   * 
   * Real implementation would use:
   * import { PublicClientApplication } from '@azure/msal-browser';
   */
  initializeAuth(): void {
    console.log('MSAL initialization would happen here');
    // In production:
    // this.msalApp = new PublicClientApplication({
    //   auth: {
    //     clientId: this.config.clientId,
    //     authority: `https://login.microsoftonline.com/${this.config.tenantId}`,
    //     redirectUri: this.config.redirectUri,
    //   },
    // });
  }

  /**
   * Login with Entra ID
   * Opens login popup or redirects to Microsoft login
   */
  async login(): Promise<void> {
    try {
      // In real app:
      // const response = await this.msalApp.loginPopup({
      //   scopes: this.config.scopes,
      // });
      // this.handleAuthResponse(response);

      // Simulated response for demo
      const mockResponse = {
        accessToken: 'mock_access_token_jwt',
        account: {
          localAccountId: 'user123',
          name: 'John Doe',
          username: 'john@contoso.com',
        },
      };

      this.handleAuthResponse(mockResponse);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  /**
   * Logout from Entra ID
   */
  async logout(): Promise<void> {
    try {
      // In real app:
      // await this.msalApp.logoutPopup();

      this.isAuthenticated.set(false);
      this.currentUser.set(null);
      this.accessToken.set(null);

      console.log('User logged out');
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  }

  /**
   * Get access token for API calls
   * Automatically refreshes if needed
   */
  async getAccessToken(): Promise<string> {
    const token = this.accessToken();

    if (token && !this.isTokenExpired(token)) {
      return token;
    }

    // Token expired or missing, refresh it
    return this.refreshToken();
  }

  /**
   * Refresh access token using refresh token
   * Part of OAuth 2.0 flow
   */
  private async refreshToken(): Promise<string> {
    try {
      // In real app:
      // const response = await this.msalApp.acquireTokenSilent({
      //   scopes: this.config.scopes,
      //   account: this.msalApp.getActiveAccount(),
      // });

      // Simulated response
      const newToken = 'mock_new_access_token_jwt';
      this.accessToken.set(newToken);
      return newToken;
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw error;
    }
  }

  /**
   * Handle authentication response
   */
  private handleAuthResponse(response: {
    accessToken: string;
    account: { localAccountId: string; name: string; username: string };
  }): void {
    this.accessToken.set(response.accessToken);
    this.currentUser.set({
      id: response.account.localAccountId,
      name: response.account.name,
      email: response.account.username,
    });
    this.isAuthenticated.set(true);

    console.log('Authentication successful:', response.account.name);
  }

  /**
   * Check if JWT token is expired
   * JWT format: header.payload.signature
   */
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expirationTime = payload.exp * 1000; // Convert to milliseconds
      return Date.now() >= expirationTime;
    } catch (error) {
      console.error('Error checking token expiration:', error);
      return true; // Assume expired if error
    }
  }

  /**
   * Get ID token claims (user information)
   * Used for display purposes (name, email, picture, etc.)
   */
  getTokenClaims(): Record<string, unknown> {
    const token = this.accessToken();
    if (!token) {
      return {};
    }

    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (error) {
      console.error('Error decoding token:', error);
      return {};
    }
  }

  /**
   * Check if user has specific scope/permission
   * In real app, would verify against token claims
   */
  hasScopeAccess(scope: string): boolean {
    const claims = this.getTokenClaims();
    const grantedScopes = (claims['scp'] as string) || '';
    return grantedScopes.includes(scope);
  }

  /**
   * Acquire token for specific resource/API
   * Useful when accessing multiple APIs with different permissions
   */
  async acquireTokenForResource(resourceScope: string): Promise<string> {
    try {
      // In real app:
      // const response = await this.msalApp.acquireTokenSilent({
      //   scopes: [resourceScope],
      //   account: this.msalApp.getActiveAccount(),
      // });
      // return response.accessToken;

      // Simulated
      return 'mock_resource_specific_token';
    } catch (error) {
      console.error('Failed to acquire token for resource:', error);
      throw error;
    }
  }

  /**
   * Consent to additional scopes (incremental consent)
   * Useful when app needs new permissions during runtime
   */
  async requestAdditionalScopes(scopes: string[]): Promise<void> {
    try {
      // In real app:
      // await this.msalApp.acquireTokenPopup({
      //   scopes: scopes,
      // });

      console.log('Additional scopes requested:', scopes);
    } catch (error) {
      console.error('Scope consent failed:', error);
      throw error;
    }
  }
}

/**
 * AZ-204 Authentication & Authorization Interview Questions:
 * 
 * Q1: What's the difference between authentication and authorization?
 * A: Authentication = verify identity (who you are)
 *    Authorization = determine access rights (what you can do)
 * 
 * Q2: What are OAuth 2.0 scopes?
 * A: Permissions that define what data/resources the app can access.
 *    Example: 'user:read', 'calendar:write'
 * 
 * Q3: What's incremental consent?
 * A: Requesting permissions at the moment they're needed, not all upfront.
 *    Better user experience and privacy.
 * 
 * Q4: How do Managed Identities work?
 * A: Azure provides automatic credential management for Azure resources.
 *    No need to store credentials; uses RBAC for permissions.
 * 
 * Q5: What's MSAL and why use it?
 * A: Microsoft Authentication Library provides secure token acquisition,
 *    token caching, refresh logic, and handles OAuth 2.0/OIDC flows.
 * 
 * Q6: JWT token structure?
 * A: header.payload.signature
 *    - Header: Token type and algorithm
 *    - Payload: Claims (user info, permissions, expiration)
 *    - Signature: Server's verification stamp
 */
