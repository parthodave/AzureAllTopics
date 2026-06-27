# AZ-204 Azure Developer Exam Preparation Guide

## 📚 Project Overview

This project is a comprehensive guide to **AZ-204: Developing Solutions for Microsoft Azure**. It includes practical implementations of all major Azure services covered in the exam.

## 🎯 Exam Focus Areas (% of exam)

- **Azure App Service**: 15-20%
- **Azure Functions**: 15-20%
- **Azure Storage**: 15-20%
- **Authentication & Authorization**: 10-15%
- **Azure Cosmos DB**: 10-15%
- **Azure Service Bus / Event Hubs**: 10-15%
- **Monitoring & Logging**: 5-10%
- **Containers & Containerization**: 5-10%

## 📁 Project Structure

```
src/
├── app/
│   ├── services/
│   │   ├── azure-storage.service.ts      # Blob Storage SDK implementation
│   │   ├── azure-keyvault.service.ts     # Key Vault secrets management
│   │   ├── azure-servicebus.service.ts   # Message queuing patterns
│   │   ├── azure-cosmos.service.ts       # NoSQL database operations
│   │   ├── azure-functions.service.ts    # Serverless invocation
│   │   ├── azure-auth.service.ts         # Entra ID / OAuth 2.0
│   │   └── application-insights.service.ts # Monitoring & telemetry
│   ├── components/
│   │   ├── dashboard.component.ts        # Main navigation dashboard
│   │   └── storage-demo.component.ts     # Practical Blob Storage demo
│   ├── app.ts                            # Root component
│   └── app.routes.ts                     # Application routing
```

## 🚀 Quick Start

### 1. Installation

```bash
npm install
```

### 2. Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload when you modify source files.

### 3. Build for Production

```bash
npm run build
```

## 🔑 Key Azure Services Covered

### 1. **Azure Blob Storage** 💾
- **File/Object Storage**: Store documents, images, videos, logs
- **Use Cases**: File uploads, backups, media streaming, data lakes
- **Key Operations**:
  - Upload/Download blobs
  - List containers and blobs
  - Set blob properties and metadata
  - Implement SAS URLs for public access

**Demo**: [Storage Demo Component](src/app/components/storage-demo.component.ts)

**Connection String**:
```
BlobEndpoint=https://<account>.blob.core.windows.net/;SharedAccessSignature=sv=...
```

**Example**:
```typescript
const blobClient = containerClient.getBlockBlobClient('file.txt');
await blobClient.upload(data, size);
```

---

### 2. **Azure Key Vault** 🔐
- **Secrets Management**: Store API keys, passwords, connection strings
- **Certificate Management**: SSL/TLS certificates
- **Best Practices**:
  - Never hardcode secrets in code
  - Use Managed Identity for authentication
  - Enable soft-delete and purge protection
  - Implement access policies or RBAC

**Demo**: See [azure-keyvault.service.ts](src/app/services/azure-keyvault.service.ts)

**Authentication**:
```typescript
// Using Managed Identity (Production)
const client = new SecretClient(vaultUrl, new DefaultAzureCredential());

// Get secret
const secret = await client.getSecret('MySecret');
```

---

### 3. **Azure Service Bus** 📨
- **Message Queuing**: Queue vs Topic patterns
- **Reliability**: Message deduplication, dead-letter queues
- **Ordering**: Sessions for ordered processing
- **Patterns**:
  - **Queue**: Point-to-point (one sender, one receiver)
  - **Topic**: Pub/Sub (one sender, multiple receivers)

**Key Scenarios**:
```typescript
// Send message to queue
await sender.sendMessages({
  body: JSON.stringify(data),
  label: 'important'
});

// Receive and process
const message = await receiver.receiveMessages(1);
await receiver.completeMessage(message);
```

**Interview Q**: What's the difference between Queue and Topic?
- **Queue**: Point-to-point messaging
- **Topic**: Publish-subscribe with multiple subscriptions

---

### 4. **Azure Cosmos DB** 🧬
- **Multi-Model NoSQL**: SQL, MongoDB, Cassandra, Table, Gremlin APIs
- **Global Distribution**: Replicated across regions
- **Consistency Levels**: Strong, Bounded, Session, Prefix, Eventual
- **Pricing**: Request Units (RUs) - throughput metric

**Partition Key Strategy** (Critical for performance):
```typescript
// Good: Evenly distributed
{ id: '123', userId: 'user-456', timestamp: '2024-01-01' }
                ^^^^^^
            Good partition key - high cardinality

// Bad: Skewed distribution
{ id: '123', country: 'US', timestamp: '2024-01-01' }
            ^^^^^^
         Bad partition key - low cardinality
```

**Query Example**:
```typescript
const results = await container.items
  .query<Document>("SELECT * FROM c WHERE c.category = @category", {
    parameters: [{ name: '@category', value: 'electronics' }]
  })
  .fetchAll();
```

---

### 5. **Azure Functions** ⚡
- **Serverless Computing**: Code runs without managing infrastructure
- **Triggers**: HTTP, Timer, Queue, Blob, Event Hub, Cosmos DB, etc.
- **Bindings**: Input/output connections simplify data access
- **Hosting Plans**:
  - **Consumption**: Pay per execution (cheapest)
  - **Premium**: Dedicated resources
  - **Dedicated**: App Service plan (always running)

**Common Trigger Types**:
```csharp
// HTTP Trigger - REST API
[FunctionName("HttpTrigger")]
public static async Task<IActionResult> Run(
    [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post")] 
    HttpRequest req)
{
    return new OkObjectResult("Hello, World!");
}

// Timer Trigger - Scheduled execution (CRON)
[FunctionName("TimerTrigger")]
public static void Run([TimerTrigger("0 0 * * * *")] TimerInfo myTimer)
{
    // Runs every hour
}

// Queue Trigger - Process messages from queue
[FunctionName("QueueTrigger")]
public static void Run(
    [QueueTrigger("myqueue")] string myQueueItem,
    ILogger log)
{
    log.LogInformation($"Message: {myQueueItem}");
}
```

**Durable Functions** (Orchestration):
```csharp
// Orchestrator function
[FunctionName("Orchestrator")]
public static async Task<string> RunOrchestrator(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var result1 = await context.CallActivityAsync("Activity1", null);
    var result2 = await context.CallActivityAsync("Activity2", result1);
    return result2;
}

// Activity function
[FunctionName("Activity1")]
public static string Activity1([ActivityTrigger] object input)
{
    return "Completed";
}
```

**Exam Focus**: Understand cold start, idempotency, and error handling.

---

### 6. **Authentication (Entra ID / OAuth 2.0)** 🔑
- **Modern Authentication**: OAuth 2.0, OpenID Connect, MSAL
- **Managed Identity**: For Azure resources (no credentials)
- **Token-Based**: JWT tokens for API authentication
- **Scopes**: Define permissions (e.g., `user.read`, `calendar.write`)

**OAuth 2.0 Flows**:

```
Authorization Code Flow (Most common for SPAs):
┌─────────────┐                       ┌──────────────┐
│ Browser/SPA │<──Authorization Code──│  Auth Server │
│             │────── Access Token ───>              │
└─────────────┘                       └──────────────┘
       │                                      │
       │<──── Use Token for API Calls ──────>│
       ▼                                      ▼
    Frontend                           Microsoft Graph
```

**MSAL Configuration**:
```typescript
const msalConfig = {
  auth: {
    clientId: 'YOUR_CLIENT_ID',
    authority: 'https://login.microsoftonline.com/YOUR_TENANT_ID',
    redirectUri: 'http://localhost:4200/auth-callback',
  },
  cache: {
    cacheLocation: 'sessionStorage', // or 'localStorage'
    storeAuthStateInCookie: false,
  }
};

const publicClientApplication = new PublicClientApplication(msalConfig);
const response = await publicClientApplication.loginPopup({
  scopes: ['https://graph.microsoft.com/.default']
});
```

**Managed Identity**:
```csharp
// No need to store credentials
var credential = new DefaultAzureCredential();
var client = new BlobContainerClient(containerUri, credential);
```

---

### 7. **Application Insights** 📊
- **Monitoring & Diagnostics**: Track performance, errors, usage
- **Telemetry Types**: Requests, exceptions, traces, metrics
- **KQL Queries**: Analyze logs with Kusto Query Language
- **Smart Detection**: Anomaly alerts

**Instrumentation**:
```typescript
// Track custom event
appInsights.trackEvent({
  name: 'UserSignedUp',
  properties: { source: 'email' },
  measurements: { duration: 250 }
});

// Track exception
appInsights.trackException({ exception: new Error('Failed') });

// Track dependency (external API call)
appInsights.trackDependency({
  name: 'GraphAPI',
  duration: 125,
  success: true,
  dependencyTypeName: 'Http'
});
```

**KQL Query Example**:
```kusto
requests
| where timestamp > ago(24h)
| where success == false
| summarize count() by resultCode
| render barchart
```

---

## 🧪 Running Tests

```bash
npm test
```

Tests are written using Vitest.

## 🔐 Security Best Practices

### 1. **Never Hardcode Secrets**
❌ **Bad**:
```typescript
const connectionString = 'DefaultEndpointsProtocol=https;AccountName=myaccount;...';
```

✅ **Good**:
```typescript
// Use Key Vault or environment variables
const connectionString = process.env['STORAGE_CONNECTION_STRING'];
```

### 2. **Use Managed Identity**
```csharp
// No credentials needed - Azure handles authentication
var credential = new DefaultAzureCredential();
var client = new SecretClient(vaultUri, credential);
```

### 3. **Implement RBAC**
Use role-based access control for least privilege:
- `Blob Data Contributor` - Write access to blobs
- `Key Vault Secrets Officer` - Manage secrets
- `Cosmos DB Built-in Data Contributor` - Database access

### 4. **Enable Encryption**
- **In Transit**: HTTPS/TLS
- **At Rest**: Encryption with Azure-managed or customer-managed keys

---

## 📝 AZ-204 Exam Tips

### Test Format
- **Duration**: 120 minutes
- **Question Count**: 50-60 questions
- **Types**: Multiple choice, drag-and-drop, code scenarios
- **Passing Score**: ~70% (700/1000)

### Time Management
- **~2 minutes per question** average
- Don't get stuck; flag and move on
- Review flagged questions if time remains

### Focus Areas
1. **Know the SDKs**: Azure.Storage.Blobs, Azure.Data.Cosmos, etc.
2. **Understand Connections**: Connection strings, SAS tokens, Managed Identity
3. **Error Handling**: Retry logic, exception handling, circuit breakers
4. **Authentication**: OAuth 2.0 flows, token lifecycle, scopes
5. **Scaling**: Partitioning, throughput, pricing models

### Common Exam Scenarios
- **Upload large files**: Understand chunking, resumable uploads
- **Handle message delivery**: Queue vs Topic, dead-letter queues
- **Optimize database queries**: Partition keys, indexes, RU costs
- **Manage secrets**: Key Vault, rotation, access policies
- **Monitor performance**: Application Insights, custom metrics

---

## 📚 Additional Resources

- [Microsoft Learn - AZ-204](https://learn.microsoft.com/en-us/training/paths/azure-developer/)
- [Azure SDKs Documentation](https://learn.microsoft.com/en-us/azure/developer/sdk/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [AZ-204 Study Guide](https://learn.microsoft.com/en-us/credentials/certifications/exams/az-204/)

---

## 💡 Learning Strategy

### Week 1-2: Core Services
- Azure Storage (Blobs, Queues)
- Azure App Service basics
- Authentication & Authorization

### Week 3-4: Data & Processing
- Azure Cosmos DB
- Azure SQL Database
- Azure Functions

### Week 5: Advanced Topics
- Service Bus & Event Hubs
- Key Vault & Managed Identity
- Monitoring & Application Insights

### Week 6: Practice & Review
- Hands-on labs in Azure Portal
- Practice exam questions
- Code implementation exercises

---

## 🤝 Contributing

Feel free to extend this project with:
- Additional service implementations
- More demo components
- Code snippets and examples
- Explanations and diagrams

---

## 📄 License

This project is for educational purposes as part of AZ-204 exam preparation.

---

**Good luck with your AZ-204 exam! 🚀**
