import { Injectable } from '@angular/core';
import { SecretClient } from '@azure/keyvault-secrets';
// import { DefaultAzureCredential } from '@azure/identity'; // Use in production

/**
 * AZ-204 Topic: Azure Key Vault
 * 
 * Key Vault is a cloud service for securely storing and accessing secrets.
 * 
 * Use cases:
 * - Store API keys, passwords, database connection strings
 * - Manage SSL/TLS certificates
 * - Use Managed Identities for applications (no hardcoded secrets)
 * - Rotate secrets automatically
 * 
 * Best practices:
 * - Never hardcode secrets in application code
 * - Use DefaultAzureCredential for authentication
 * - Enable Key Vault access policies or role-based access control (RBAC)
 * - Use versioning and soft-delete features
 */
@Injectable({
  providedIn: 'root'
})
export class AzureKeyVaultService {
  private secretClient: SecretClient | null = null;

  /**
   * Initialize Secret Client
   * In production, use DefaultAzureCredential for managed identity authentication
   * 
   * Example:
   * new SecretClient(vaultUrl, new DefaultAzureCredential())
   */
  initializeSecretClient(vaultUrl: string): void {
    // This is a placeholder for initialization
    // In real implementation:
    // this.secretClient = new SecretClient(vaultUrl, new DefaultAzureCredential());
    console.log(`Key Vault initialized: ${vaultUrl}`);
  }

  /**
   * Get secret from Key Vault
   * 
   * Example use case: Retrieve database connection string
   */
  async getSecret(secretName: string): Promise<string | undefined> {
    if (!this.secretClient) {
      throw new Error('Secret client not initialized');
    }

    try {
      const secret = await this.secretClient.getSecret(secretName);
      return secret.value;
    } catch (error) {
      console.error(`Error retrieving secret: ${secretName}`, error);
      throw error;
    }
  }

  /**
   * Set/Update secret in Key Vault
   * 
   * Important: In production, use secure mechanisms for secret rotation
   */
  async setSecret(secretName: string, secretValue: string): Promise<void> {
    if (!this.secretClient) {
      throw new Error('Secret client not initialized');
    }

    try {
      await this.secretClient.setSecret(secretName, secretValue);
      console.log(`Secret '${secretName}' updated successfully`);
    } catch (error) {
      console.error(`Error setting secret: ${secretName}`, error);
      throw error;
    }
  }

  /**
   * Delete secret (soft delete - can be recovered for 90 days)
   */
  async deleteSecret(secretName: string): Promise<void> {
    if (!this.secretClient) {
      throw new Error('Secret client not initialized');
    }

    try {
      await this.secretClient.beginDeleteSecret(secretName);
      console.log(`Secret '${secretName}' deleted (soft delete enabled)`);
    } catch (error) {
      console.error(`Error deleting secret: ${secretName}`, error);
      throw error;
    }
  }

  /**
   * List all secrets in Key Vault
   * 
   * AZ-204 exam tip: Understand pagination for large secret lists
   */
  async listSecrets(): Promise<{ name: string; id: string }[]> {
    if (!this.secretClient) {
      throw new Error('Secret client not initialized');
    }

    const secrets = [];
    try {
      for await (const secretProperties of this.secretClient.listPropertiesOfSecrets()) {
        secrets.push({
          name: secretProperties.name,
          id: secretProperties.id || '',
        });
      }
      return secrets;
    } catch (error) {
      console.error('Error listing secrets', error);
      throw error;
    }
  }

  /**
   * Get secret metadata (without the actual secret value)
   * Useful for checking secret versions and properties
   */
  async getSecretMetadata(secretName: string): Promise<{
    name: string;
    contentType?: string;
    enabled: boolean;
    createdOn?: Date;
    updatedOn?: Date;
  }> {
    if (!this.secretClient) {
      throw new Error('Secret client not initialized');
    }

    try {
      const secretProperties = await this.secretClient.getSecret(secretName);
      return {
        name: secretProperties.name,
        contentType: secretProperties.contentType,
        enabled: secretProperties.properties.enabled || true,
        createdOn: secretProperties.properties.createdOn,
        updatedOn: secretProperties.properties.updatedOn,
      };
    } catch (error) {
      console.error(`Error retrieving secret metadata: ${secretName}`, error);
      throw error;
    }
  }

  /**
   * Purge a deleted secret (permanent deletion)
   * Note: Only available if purge protection is disabled
   */
  async purgeDeletedSecret(secretName: string): Promise<void> {
    if (!this.secretClient) {
      throw new Error('Secret client not initialized');
    }

    try {
      await this.secretClient.purgeDeletedSecret(secretName);
      console.log(`Secret '${secretName}' permanently purged`);
    } catch (error) {
      console.error(`Error purging secret: ${secretName}`, error);
      throw error;
    }
  }
}

/**
 * AZ-204 Key Vault Interview Questions:
 * 
 * Q1: What's the difference between access policies and RBAC in Key Vault?
 * A: Access policies are vault-level permissions; RBAC is fine-grained role assignments.
 * 
 * Q2: How do you authenticate an app to Key Vault without storing credentials?
 * A: Use Managed Identity (DefaultAzureCredential) for Azure-hosted apps.
 * 
 * Q3: Can you recover a deleted secret?
 * A: Yes, if soft-delete is enabled (default). Purge after 90 days = permanent deletion.
 * 
 * Q4: What are common secrets to store in Key Vault?
 * A: DB connection strings, API keys, SSL certificates, service passwords, tokens.
 */
