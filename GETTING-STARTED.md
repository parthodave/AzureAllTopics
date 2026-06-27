# 🚀 Getting Started with AZ-204 Exam Preparation

Welcome to your **AZ-204: Developing Solutions for Microsoft Azure** exam prep project!

## 📋 What You've Got

This project is a **complete interactive learning platform** for the AZ-204 exam. It includes:

### ✅ 7 Azure Services Implemented
1. **Azure Storage** (Blob Storage, Queues, Tables)
2. **Azure Key Vault** (Secrets & Certificate Management)
3. **Azure Service Bus** (Message Queuing & Pub/Sub)
4. **Azure Cosmos DB** (NoSQL Database)
5. **Azure Functions** (Serverless Computing)
6. **Azure Authentication** (Entra ID / OAuth 2.0)
7. **Application Insights** (Monitoring & Telemetry)

### 📚 Documentation
- **AZ-204-STUDY-GUIDE.md** (400+ lines) - Comprehensive guide to all services
- **AZ-204-QUICK-REFERENCE.md** - Cheat sheet for exam day
- Code comments with **Interview Q&A** in each service
- Best practices and security guidelines

### 💻 Interactive Components
- **Dashboard** - Overview of all topics with navigation
- **Storage Demo** - Practical example of Blob Storage operations

---

## 🎯 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

This installs:
- Azure SDKs for all services
- Angular 21 framework
- Development tools

### 2. Start Development Server
```bash
npm start
```

Open browser: `http://localhost:4200`

### 3. Explore Topics
- Click any service card on the dashboard
- Try the **Storage Demo** component
- Read code comments for explanations

---

## 📖 Study Path (Recommended)

### **Week 1: Storage & Basics**
- [ ] Read: [Azure Storage section](AZ-204-STUDY-GUIDE.md#1-azure-blob-storage)
- [ ] Explore: Storage Demo component
- [ ] Implement: Try uploading/downloading files
- [ ] Learn: Connection strings, access tiers, SAS tokens
- [ ] Code: Review [azure-storage.service.ts](src/app/services/azure-storage.service.ts)

### **Week 2: Messaging & Queuing**
- [ ] Read: [Service Bus section](AZ-204-STUDY-GUIDE.md#3-azure-service-bus)
- [ ] Learn: Queue vs Topic patterns
- [ ] Code: Review [azure-servicebus.service.ts](src/app/services/azure-servicebus.service.ts)
- [ ] Practice: Understand message lifecycle (send → receive → complete)

### **Week 3: Data & Databases**
- [ ] Read: [Cosmos DB section](AZ-204-STUDY-GUIDE.md#4-azure-cosmos-db)
- [ ] Learn: Partition keys, consistency levels, RU pricing
- [ ] Code: Review [azure-cosmos.service.ts](src/app/services/azure-cosmos.service.ts)
- [ ] Practice: Design partition strategies

### **Week 4: Serverless & Functions**
- [ ] Read: [Functions section](AZ-204-STUDY-GUIDE.md#5-azure-functions)
- [ ] Learn: Triggers, bindings, hosting plans
- [ ] Code: Review [azure-functions.service.ts](src/app/services/azure-functions.service.ts)
- [ ] Practice: Different trigger types

### **Week 5: Authentication & Security**
- [ ] Read: [Authentication section](AZ-204-STUDY-GUIDE.md#6-authentication-entra-id--oauth-20)
- [ ] Learn: OAuth 2.0 flows, MSAL, tokens
- [ ] Code: Review [azure-auth.service.ts](src/app/services/azure-auth.service.ts)
- [ ] Learn: Key Vault patterns ([azure-keyvault.service.ts](src/app/services/azure-keyvault.service.ts))

### **Week 6: Monitoring & Exam Prep**
- [ ] Read: [Application Insights section](AZ-204-STUDY-GUIDE.md#7-application-insights)
- [ ] Learn: Telemetry, KQL queries, alerting
- [ ] Code: Review [application-insights.service.ts](src/app/services/application-insights.service.ts)
- [ ] Practice: Full exam simulations

---

## 🔧 Configure for Your Environment

### Option 1: Local Development (No Azure Account Needed)
Services will log to console but won't actually call Azure.

```typescript
// In components, this is fine for learning:
await this.storageService.uploadFile(...);
// Will log success but not actually upload
```

### Option 2: With Real Azure Resources

1. **Create Azure Resources**:
   ```bash
   # Use Azure Portal or Azure CLI
   az storage account create --name mystorageaccount --resource-group mygroup
   ```

2. **Get Connection Strings**:
   - Azure Portal → Your Resource → Access Keys → Copy Connection String

3. **Update Configuration**:
   ```typescript
   // src/environments/environment.ts
   export const environment = {
     storage: {
       connectionString: 'YOUR_ACTUAL_CONNECTION_STRING'
     }
   };
   ```

4. **Initialize Services**:
   ```typescript
   constructor(private storage: AzureStorageService) {
     storage.initializeBlobClient('...', connectionString);
   }
   ```

### Option 3: Use .env Files (Recommended)
```bash
# Create .env file (add to .gitignore)
AZURE_STORAGE_CONNECTION_STRING=DefaultEndpointsProtocol=https;...
AZURE_KEY_VAULT_URL=https://myvault.vault.azure.net/
AZURE_SERVICE_BUS_CONNECTION_STRING=Endpoint=sb://...
```

Load in your app:
```typescript
const connectionString = process.env['AZURE_STORAGE_CONNECTION_STRING'];
```

---

## 💡 How to Use This Project

### 🎓 For Learning
1. Read the **Study Guide** ([AZ-204-STUDY-GUIDE.md](AZ-204-STUDY-GUIDE.md))
2. Explore **Service Implementations** (src/app/services/)
3. Review **Code Comments** - Each service has detailed explanations
4. Read **Interview Q&A** - Each service file ends with exam questions
5. Study **Best Practices** - Security patterns and optimizations

### 💻 For Hands-On Practice
1. Create real Azure resources
2. Update configuration with real connection strings
3. Run the application
4. Test each service operation
5. Modify code to experiment

### 📝 For Quick Reference
1. Use **Quick Reference Card** ([AZ-204-QUICK-REFERENCE.md](AZ-204-QUICK-REFERENCE.md))
2. Compare service features in tables
3. Review exam score breakdown
4. Check last-minute checklist

---

## 🧪 Testing & Validation

### Run Unit Tests
```bash
npm test
```

### Build for Production
```bash
npm run build
```

Output will be in `dist/` folder, ready to deploy to Azure!

---

## 📝 Key Files Reference

| File | Purpose |
|------|---------|
| [AZ-204-STUDY-GUIDE.md](AZ-204-STUDY-GUIDE.md) | Complete study guide (400+ lines) |
| [AZ-204-QUICK-REFERENCE.md](AZ-204-QUICK-REFERENCE.md) | Exam day cheat sheet |
| [src/app/services/](src/app/services/) | 7 Azure service implementations |
| [src/app/components/](src/app/components/) | Interactive demo components |
| [src/environments/environment.ts](src/environments/environment.ts) | Configuration template |
| [src/app/app.routes.ts](src/app/app.routes.ts) | Application routing |

---

## 🎯 Exam Tips

### Study Efficiently
- **Active Learning**: Write code, not just read
- **Spaced Repetition**: Review topics multiple times
- **Practice Tests**: Take 2-3 full practice exams
- **Hands-On Labs**: Spend at least 10 hours in Azure Portal

### Day Before Exam
- [ ] Review [Quick Reference Card](AZ-204-QUICK-REFERENCE.md)
- [ ] Do a quick practice test
- [ ] Get good sleep
- [ ] Don't cram new topics

### During Exam
- [ ] Read questions carefully (some have tricks)
- [ ] Flag difficult questions, come back later
- [ ] Manage time: ~2 minutes per question
- [ ] Review flagged questions if time remains

### Most Important Concepts (Priority)
1. **Connection Strings** - All 7 services
2. **Partition Keys** - Cosmos DB
3. **Message Patterns** - Queue vs Topic
4. **OAuth 2.0 Flow** - Authorization code
5. **Error Handling** - Try/catch patterns
6. **SAS Tokens** - Shared access
7. **Managed Identity** - No hardcoded secrets
8. **Cold Starts** - Functions optimization

---

## 🚨 Common Mistakes to Avoid

❌ **Hardcoding Secrets**
```csharp
// DON'T DO THIS!
var connectionString = "DefaultEndpointsProtocol=https;...";
```

✅ **Use Environment Variables or Key Vault**
```csharp
// DO THIS!
var connectionString = Environment.GetEnvironmentVariable("AZURE_STORAGE_CONNECTION_STRING");
```

---

❌ **Wrong Partition Key**
```csharp
// DON'T DO THIS! (Low cardinality = hot partition)
partitionKey: '/country'  // Only ~200 possible values
```

✅ **Good Partition Key**
```csharp
// DO THIS! (High cardinality = even distribution)
partitionKey: '/userId'  // Millions of unique values
```

---

❌ **No Error Handling**
```csharp
// DON'T DO THIS!
await blobClient.UploadAsync(stream);
```

✅ **Proper Error Handling**
```csharp
// DO THIS!
try {
    await blobClient.UploadAsync(stream);
}
catch (Azure.RequestFailedException ex) when (ex.Status == 409) {
    // Handle conflict
}
```

---

## 📞 Support & Resources

### Microsoft Learn (Free)
- [AZ-204 Learning Path](https://learn.microsoft.com/en-us/training/paths/azure-developer/)
- [Azure SDKs Documentation](https://learn.microsoft.com/en-us/azure/developer/sdk/)

### Practice Tests
- [Microsoft Learn Practice Test](https://learn.microsoft.com/en-us/certifications/exams/az-204/)
- MeasureUp, ExamTopics, A Cloud Guru

### This Project
- 7 fully documented services with code examples
- 2+ interactive components
- 400+ lines of study guide
- Cheat sheet for exam day

---

## ✨ Next Steps

1. **Right Now**: Install and run the app (`npm install && npm start`)
2. **Today**: Explore the Dashboard and Storage Demo
3. **This Week**: Read the Study Guide section by section
4. **Next Week**: Set up real Azure resources and test them
5. **Ongoing**: Solve practice exam questions
6. **Final Week**: Take a full practice exam

---

## 🎓 You've Got This! 💪

The AZ-204 exam tests **practical Azure development skills**. This project gives you:
- ✅ Real SDK implementations
- ✅ Best practices
- ✅ Interview Q&A
- ✅ Complete documentation

**Study actively, practice hands-on, and you'll pass!**

---

**Last Updated**: January 2024
**Angular Version**: 21.0.0
**Node Version**: 20+

Good luck! 🚀
