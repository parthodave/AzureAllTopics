# TopicsAzure - AZ-204 Exam Preparation

**Complete Angular + Azure learning platform for the AZ-204 certification exam**

## 🎯 What is This?

This is an **interactive web application** that teaches you **Microsoft Azure for developers (AZ-204 exam)**. It includes:

- 7️⃣ **Fully documented Azure services** with SDK examples
- 💻 **Interactive demo components** to understand concepts hands-on
- 📚 **400+ page study guide** with interview questions
- 🎓 **Best practices** and security patterns
- 🚀 **Ready-to-use code** you can copy for your projects

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Open browser
# http://localhost:4200
```

## 📖 Documentation (Read in Order)

1. **[GETTING-STARTED.md](GETTING-STARTED.md)** ⭐ **START HERE**
   - Quick setup in 5 minutes
   - Recommended study path (6 weeks)
   - How to use this project

2. **[AZ-204-STUDY-GUIDE.md](AZ-204-STUDY-GUIDE.md)** (400+ lines)
   - Comprehensive guide to all Azure services
   - Connection strings & authentication
   - Code examples and best practices
   - Interview Q&A for each topic

3. **[AZ-204-QUICK-REFERENCE.md](AZ-204-QUICK-REFERENCE.md)** (Exam Day)
   - Cheat sheet tables and comparisons
   - Essential concepts summary
   - Last-minute checklist

## 🏗️ Project Structure

```
src/app/
├── services/                    # 7 Azure Services
│   ├── azure-storage.service.ts        # Blob Storage, Queues, Tables
│   ├── azure-keyvault.service.ts       # Secrets Management
│   ├── azure-servicebus.service.ts     # Message Queuing
│   ├── azure-cosmos.service.ts         # NoSQL Database
│   ├── azure-functions.service.ts      # Serverless
│   ├── azure-auth.service.ts           # OAuth 2.0 / Entra ID
│   └── application-insights.service.ts # Monitoring
│
├── components/                  # Demo Components
│   ├── dashboard.component.ts          # Main navigation
│   └── storage-demo.component.ts       # Interactive examples
│
├── app.ts                       # Root component
└── app.routes.ts               # Navigation routes
```

## 📚 7 Azure Services Covered

### 1. **Azure Storage** 💾
- Blob Storage (file uploads, downloads)
- Queues (async messaging)
- Tables (NoSQL key-value)
- Access tiers (Hot, Cool, Archive)

**File**: [azure-storage.service.ts](src/app/services/azure-storage.service.ts)

### 2. **Azure Key Vault** 🔐
- Secrets management
- Certificate management
- Access policies & RBAC
- Soft-delete & purge protection

**File**: [azure-keyvault.service.ts](src/app/services/azure-keyvault.service.ts)

### 3. **Azure Service Bus** 📨
- Queue (point-to-point)
- Topic (publish-subscribe)
- Message deduplication
- Dead-letter queues

**File**: [azure-servicebus.service.ts](src/app/services/azure-servicebus.service.ts)

### 4. **Azure Cosmos DB** 🧬
- NoSQL database (multiple APIs)
- Global replication
- Partition strategies
- Consistency levels

**File**: [azure-cosmos.service.ts](src/app/services/azure-cosmos.service.ts)

### 5. **Azure Functions** ⚡
- HTTP triggers
- Scheduled execution
- Queue processing
- Durable functions

**File**: [azure-functions.service.ts](src/app/services/azure-functions.service.ts)

### 6. **Authentication** 🔑
- OAuth 2.0 flows
- Entra ID / Azure AD
- Managed identities
- Token lifecycle

**File**: [azure-auth.service.ts](src/app/services/azure-auth.service.ts)

### 7. **Application Insights** 📊
- Performance monitoring
- Exception tracking
- Custom telemetry
- KQL queries

**File**: [application-insights.service.ts](src/app/services/application-insights.service.ts)

## 💡 How to Use

### 🎓 For Studying
1. Read [GETTING-STARTED.md](GETTING-STARTED.md)
2. Run the app (`npm start`)
3. Explore each service on the dashboard
4. Read the Study Guide section for each topic
5. Review code comments (detailed explanations + Q&A)

### 💻 For Hands-On Practice
1. Create real Azure resources
2. Update [environment.ts](src/environments/environment.ts) with connection strings
3. Test each service with real Azure APIs
4. Modify code and experiment

### 📝 For Exam Prep
1. Review [Quick Reference Card](AZ-204-QUICK-REFERENCE.md)
2. Take practice tests
3. Use cheat sheet during practice exams
4. Focus on tables and comparisons

## 🎯 Exam Coverage

| Topic | Lines of Code | Interview Q&A | Best Practices |
|-------|---------------|---------------|----------------|
| Storage | 150 | 4 | ✅ |
| Key Vault | 130 | 4 | ✅ |
| Service Bus | 200 | 6 | ✅ |
| Cosmos DB | 220 | 5 | ✅ |
| Functions | 180 | 6 | ✅ |
| Authentication | 160 | 6 | ✅ |
| App Insights | 170 | 6 | ✅ |

**Total**: 1,210+ lines of documented code

## 🔧 Configuration

All services are configured in [src/environments/environment.ts](src/environments/environment.ts):

```typescript
export const environment = {
  storage: {
    connectionString: 'YOUR_STORAGE_CONNECTION_STRING',
  },
  keyVault: {
    vaultUrl: 'YOUR_KEY_VAULT_URL',
  },
  serviceBus: {
    connectionString: 'YOUR_SERVICE_BUS_CONNECTION_STRING',
  },
  // ... and more
};
```

## 📦 Azure SDKs Included

```json
{
  "@azure/storage-blob": "^13.8.0",
  "@azure/identity": "^4.0.1",
  "@azure/keyvault-secrets": "^4.7.0",
  "@azure/service-bus": "^7.10.0",
  "@azure/cosmos": "^4.1.1",
  "@azure/monitor-opentelemetry": "^1.7.0"
}
```

## ✨ Features

- ✅ Production-ready code examples
- ✅ Error handling patterns
- ✅ Security best practices
- ✅ Connection string management
- ✅ Interview Q&A for each service
- ✅ Exam tips and strategies
- ✅ Configuration templates
- ✅ 6-week study plan

## 🎓 Study Tips

1. **Week 1-2**: Storage & App Service
2. **Week 3**: Messaging (Service Bus, Event Hubs)
3. **Week 4**: Databases (Cosmos DB)
4. **Week 5**: Functions & Authentication
5. **Week 6**: Monitoring & Practice Exams

**Total Study Time**: 30-40 hours

## 🚀 Deployment

### To Azure
```bash
# Build the app
npm run build

# Deploy to Azure (requires Azure CLI)
az webapp deployment
```

### To GitHub Pages
```bash
npm install -g angular-cli-ghpages
ng build --prod
ngh --dir dist/angular
```

## 📞 Resources

- [Microsoft Learn - AZ-204](https://learn.microsoft.com/en-us/training/paths/azure-developer/)
- [Azure SDKs](https://learn.microsoft.com/en-us/azure/developer/sdk/)
- [Exam Info](https://learn.microsoft.com/en-us/credentials/certifications/exams/az-204/)

## 💪 Ready to Pass?

1. **Start**: `npm install && npm start`
2. **Study**: Read [GETTING-STARTED.md](GETTING-STARTED.md)
3. **Practice**: Use interactive components
4. **Review**: Study Guide + Quick Reference
5. **Pass**: Take the exam! 🎉

---

**Good luck with your AZ-204 exam! 🚀**

Generated with ❤️ for Azure developers everywhere.


```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
