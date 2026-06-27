/**
 * Environment Configuration for AZ-204 Application
 * 
 * IMPORTANT: Never commit real credentials to version control!
 * Use .env files or Azure Key Vault for sensitive data.
 * 
 * Example: Create src/environments/environment.local.ts for development
 */

export const environment = {
  production: false,

  // ========================
  // Azure Storage Configuration
  // ========================
  storage: {
    // Connection string format:
    // DefaultEndpointsProtocol=https;AccountName=myaccount;AccountKey=mykey;EndpointSuffix=core.windows.net
    connectionString: 'YOUR_STORAGE_CONNECTION_STRING',

    // Or use SAS token for more secure access:
    // https://myaccount.blob.core.windows.net/?sv=2023-01-01&ss=b&srt=sco&sp=rwdlac&se=2024-12-31T23:59:59Z&st=2024-01-01T00:00:00Z&spr=https&sig=SIGNATURE
    sasUrl: 'YOUR_STORAGE_SAS_URL',

    // Default container for demos
    defaultContainer: 'demo-container'
  },

  // ========================
  // Azure Key Vault Configuration
  // ========================
  keyVault: {
    // Format: https://myvault.vault.azure.net/
    vaultUrl: 'YOUR_KEY_VAULT_URL',

    // For local development - can be used with DefaultAzureCredential
    // In production, use Managed Identity
    tenantId: 'YOUR_TENANT_ID'
  },

  // ========================
  // Azure Service Bus Configuration
  // ========================
  serviceBus: {
    // Format: Endpoint=sb://mynamespace.servicebus.windows.net/;SharedAccessKeyName=RootManageSharedAccessKey;SharedAccessKey=KEY
    connectionString: 'YOUR_SERVICE_BUS_CONNECTION_STRING',

    // Queue names for demos
    queues: {
      ordersQueue: 'orders-queue',
      notificationsQueue: 'notifications-queue'
    },

    // Topic names for pub/sub
    topics: {
      eventsTopic: 'events-topic',
      loggingTopic: 'logging-topic'
    }
  },

  // ========================
  // Azure Cosmos DB Configuration
  // ========================
  cosmosDb: {
    // Connection string format:
    // AccountEndpoint=https://myaccount.documents.azure.com:443/;AccountKey=mykey;
    connectionString: 'YOUR_COSMOS_DB_CONNECTION_STRING',

    // Database and container names
    databaseId: 'AZ204Database',
    containers: {
      orders: {
        id: 'Orders',
        partitionKeyPath: '/userId'
      },
      products: {
        id: 'Products',
        partitionKeyPath: '/category'
      }
    }
  },

  // ========================
  // Azure Functions Configuration
  // ========================
  functions: {
    // URL of your deployed Azure Functions app
    // Format: https://myfunctionapp.azurewebsites.net
    appUrl: 'http://localhost:7071', // Local development

    // Function names
    functions: {
      processOrder: 'ProcessOrder',
      sendEmail: 'SendEmail',
      generateReport: 'GenerateReport'
    }
  },

  // ========================
  // Azure Authentication (Entra ID) Configuration
  // ========================
  authentication: {
    // Get these from Azure Portal > App Registrations
    clientId: 'YOUR_CLIENT_ID',
    tenantId: 'YOUR_TENANT_ID',

    // Authority URL for token endpoint
    authority: 'https://login.microsoftonline.com/YOUR_TENANT_ID',

    // Redirect URI (must match app registration)
    redirectUri: 'http://localhost:4200/auth-callback',

    // Scopes for API permissions
    scopes: {
      graph: ['https://graph.microsoft.com/.default'],
      customApi: ['api://YOUR_API_CLIENT_ID/.default']
    },

    // Optional: PKCE for browser-based apps
    usePkce: true
  },

  // ========================
  // Application Insights Configuration
  // ========================
  appInsights: {
    // Get from Azure Portal > Application Insights > Properties
    instrumentationKey: 'YOUR_INSTRUMENTATION_KEY',

    // Or use connection string (recommended)
    connectionString: 'InstrumentationKey=YOUR_KEY;IngestionEndpoint=https://YOUR_REGION.in.applicationinsights.azure.com/;LiveEndpoint=https://YOUR_REGION.livediagnostics.monitor.azure.com/',

    // Settings
    enableDebug: true,
    samplingPercentage: 100 // 100 = no sampling (for dev), use 10-50 for production
  },

  // ========================
  // General Configuration
  // ========================
  apiBaseUrl: 'https://api.example.com',
  logLevel: 'debug' // 'debug', 'info', 'warn', 'error'
};

/**
 * How to use these configurations:
 * 
 * 1. In services:
 *    import { environment } from '../../environments/environment';
 *    const connectionString = environment.storage.connectionString;
 * 
 * 2. Never commit real values:
 *    - Add environment.local.ts to .gitignore
 *    - Use environment variables or Key Vault in production
 *    - Replace YOUR_* with actual values only locally
 * 
 * 3. Development vs Production:
 *    - src/environments/environment.ts (development - local values)
 *    - src/environments/environment.prod.ts (production - from Key Vault)
 * 
 * 4. How to get credentials:
 * 
 *    Azure Storage:
 *    - Azure Portal > Storage Account > Access Keys
 * 
 *    Key Vault:
 *    - Azure Portal > Key Vault > Properties > Vault URI
 * 
 *    Service Bus:
 *    - Azure Portal > Service Bus Namespace > Shared access policies
 * 
 *    Cosmos DB:
 *    - Azure Portal > Cosmos DB Account > Keys > Connection String
 * 
 *    Azure Functions:
 *    - Local: http://localhost:7071 (Azure Functions Core Tools)
 *    - Production: https://functionappname.azurewebsites.net
 * 
 *    Entra ID:
 *    - Azure Portal > App Registrations > Your App > Overview
 * 
 *    Application Insights:
 *    - Azure Portal > Application Insights > Properties
 */
