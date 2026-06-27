# AZ-204 Quick Reference Card

## 🎯 Essential Concepts Cheat Sheet

### Azure Storage Services Comparison

| Service | Purpose | Use Case | Pricing |
|---------|---------|----------|---------|
| **Blob Storage** | Unstructured data (files) | Documents, media, backups | Per GB + operations |
| **File Share** | Managed file shares | Replace on-prem NFS/SMB | Per GB + operations |
| **Queue Storage** | Simple messaging | Task queues, work distribution | Per million operations |
| **Table Storage** | NoSQL key-value | Lightweight structured data | Per million operations |
| **Data Lake** | Big data analytics | Data science, logs analysis | Per GB |

### Blob Storage Access Tiers

```
┌─────────────────────────────────────────────────────┐
│ HOT (Frequent Access)     │  ✅ LOWEST access cost  │
│                           │  ✅ HIGHEST storage cost│
│ Cost: $0.0184/GB + $0.001/op                        │
├─────────────────────────────────────────────────────┤
│ COOL (30+ days unused)    │  🟡 MEDIUM access cost  │
│                           │  🟡 MEDIUM storage cost │
│ Cost: $0.01/GB + $0.01/op                           │
├─────────────────────────────────────────────────────┤
│ COLD (90+ days unused)    │  🟡 HIGH access cost    │
│                           │  🟡 LOW storage cost    │
│ Cost: $0.004/GB + $0.02/op                          │
├─────────────────────────────────────────────────────┤
│ ARCHIVE (180+ days)       │  ❌ HIGHEST access cost │
│                           │  ✅ LOWEST storage cost │
│ Cost: $0.002/GB + $0.05/op                          │
└─────────────────────────────────────────────────────┘
```

### Azure App Service Plans

| Plan | Compute | Features | Cost |
|------|---------|----------|------|
| **Free** | Shared | 1GB storage, basic | Free |
| **Shared** | Shared | Custom domain | $10-20 |
| **Basic** | Dedicated | Auto-scaling, HTTPS | $55+ |
| **Standard** | Dedicated | Staging slots, backups | $110+ |
| **Premium** | Isolated | High performance, isolation | $500+ |

### Azure Functions Hosting Plans

```
CONSUMPTION PLAN (Serverless)
├─ Pay only for executions
├─ Auto-scales instantly
├─ Cold start ~1-5 seconds
├─ Max timeout: 10 minutes
└─ Best for: Variable workloads

PREMIUM PLAN
├─ Dedicated instances
├─ Pre-warmed instances
├─ Cold start <100ms
├─ Max timeout: 60 minutes
└─ Best for: Predictable load + low latency

DEDICATED (App Service Plan)
├─ Always running
├─ Explicit sizing
├─ Cold start: None
├─ Max timeout: 24 hours
└─ Best for: Continuous background jobs
```

### Service Bus vs Event Hubs

| Feature | Service Bus | Event Hubs |
|---------|-------------|-----------|
| **Throughput** | Messages/sec | Millions of events/sec |
| **Messaging** | Transactional | Stream processing |
| **Guarantee** | Exactly-once | At-least-once |
| **Retention** | 1 hour - 14 days | 1 day - 7 days |
| **Use Case** | Queues, Orders | Event streaming, Telemetry |
| **Pricing** | Per million msgs | Throughput units |

### Cosmos DB Consistency Levels (Strongest → Weakest)

```
STRONG CONSISTENCY
  └─ Latest write always visible
     └─ Slowest, most expensive
     └─ For: Financial, medical data

BOUNDED STALENESS
  └─ Max lag of K operations or T seconds
  └─ For: Time-sensitive data with tolerance

SESSION CONSISTENCY ⭐ (Default)
  └─ Consistent within user's session
  └─ Good balance of speed & consistency
  └─ For: Most applications

CONSISTENT PREFIX
  └─ Never see out-of-order writes
  └─ For: Comment threads, versioning

EVENTUAL CONSISTENCY
  └─ No guarantees on order
  └─ Fastest, cheapest
  └─ For: Ad analytics, counters
```

### Partition Key Strategy

```
❌ BAD PARTITION KEY          ✅ GOOD PARTITION KEY
├─ country (few values)      ├─ userId (many values)
├─ status (few values)       ├─ timestamp (spread over time)
├─ isActive (only 2 values)  ├─ email (unique)
└─ Creates hot partitions    └─ Evenly distributed

RU Cost Impact:
- Bad partition key = hot partitions = 10x cost!
- Good partition key = even distribution = optimal cost
```

### Azure Authentication Flows

```
AUTHORIZATION CODE FLOW (Recommended for SPAs)
┌─────────────┐                  ┌──────────────────┐
│   Browser   │──Code────────→ │  Token Endpoint  │
│   App       │←─Access Token──│  (Entra ID)      │
└─────────────┘                  └──────────────────┘
     │                                   │
     ▼                                   ▼
   Frontend                      Microsoft Graph
   (Uses Token)                  (Validates Token)

CLIENT CREDENTIALS FLOW (App-to-App)
┌─────────────┐    Client ID     ┌──────────────────┐
│   App 1     │ + Client Secret  │  Token Endpoint  │
│   (Service) │─────────────────→│  (Entra ID)      │
│             │←─Access Token───│                  │
└─────────────┘                  └──────────────────┘
     │
     ▼
   App 2 (Validates Token)

JWT TOKEN STRUCTURE
Header.Payload.Signature
  │      │         │
  │      │         └─ Signature = HMAC-SHA256(Header + Payload + Secret)
  │      │
  │      └─ { "sub": "user123", "aud": "api", "exp": 1234567890 }
  │
  └─ { "alg": "HS256", "typ": "JWT" }
```

### Key Vault Access Control

```
METHOD 1: ACCESS POLICIES (Vault-level)
┌──────────────────┐
│ Identity         │ → List, Get, Set, Delete permissions
│ Permissions      │
│ Resource         │
└──────────────────┘
Good for: Simple use cases

METHOD 2: RBAC (Fine-grained)
┌──────────────────┐
│ Role             │ → Key Vault Administrator
│ Assignment Scope │ → /subscriptions/xxx/resourceGroups/yyy
│ Principal        │ → Service Principal, Managed Identity
└──────────────────┘
Good for: Enterprise, least privilege

MANAGED IDENTITY (Best Practice)
┌────────────────┐
│ Azure Resource │ (App Service, Function, VM)
│ (Built-in ID) │
└────────────────┘
     │ (Automatic Azure auth)
     ▼
   Key Vault
```

### Application Insights Metrics

```
REQUEST METRICS
├─ Request count
├─ Request duration
├─ Failed requests
└─ Server response time

DEPENDENCY METRICS
├─ Database query time
├─ External API calls
├─ Queue message processing
└─ Cache hit rate

CUSTOM METRICS
├─ Business events (purchases, signups)
├─ User engagement (feature usage)
├─ Performance counters
└─ Custom telemetry

ALERTING
├─ Failed request rate > 5%
├─ Response time > 2 seconds
├─ Exception rate increases
└─ Custom metric thresholds
```

## 🔑 Critical Exam Concepts

### Connection String Priority
```
1. Environment variables (STORAGE_CONNECTION_STRING)
2. Key Vault (Get from DefaultAzureCredential)
3. Configuration files (appsettings.json)
4. Never: Hardcoded in code ❌
```

### Error Handling Pattern
```csharp
try {
    // Attempt operation
    await blobClient.UploadAsync(stream);
}
catch (Azure.RequestFailedException ex) when (ex.Status == 404) {
    // Handle not found
}
catch (Azure.RequestFailedException ex) when (ex.Status == 409) {
    // Handle conflict (already exists)
}
catch (OperationCanceledException) {
    // Handle timeout
}
catch (Exception ex) {
    // Log and rethrow
}
```

### SAS Token vs Managed Identity

```
SAS TOKEN (Shared Access Signature)
├─ Limited time/permissions
├─ Scoped to specific resource
├─ Can be revoked instantly
├─ Good for: Temporary access, public sharing
└─ Format: ?sv=2023-01-01&ss=b&srt=sco&...

MANAGED IDENTITY
├─ Azure-managed credentials
├─ No expiration management
├─ Integrated with RBAC
├─ Good for: App-to-Azure resources
└─ No tokens in code!
```

### Scaling Strategies

| Service | Scaling Method | Cost Impact |
|---------|----------------|------------|
| **App Service** | Horizontal (add instances) | Linear ↗️ |
| **Functions** | Automatic (consumption plan) | Auto ↔️ |
| **Cosmos DB** | Partition key distribution | High ↑↑ |
| **Service Bus** | Namespaces & throughput units | Predictable ↔️ |

## 📊 Exam Score Breakdown (How to Pass)

```
Total Questions: 50-60
Passing Score: 70% (700/1000)
Time Budget: ~2 min/question

QUESTION WEIGHT (Estimated):
├─ Storage & Files: 12 questions (20%)
├─ Functions: 10 questions (17%)
├─ App Service: 10 questions (17%)
├─ Cosmos DB: 6 questions (10%)
├─ Authentication: 6 questions (10%)
├─ Service Bus: 6 questions (10%)
└─ Monitoring: 4 questions (7%)

MUST-KNOW Topics:
✅ Connection strings & SAS tokens
✅ Partition keys (Cosmos DB)
✅ Trigger types (Functions)
✅ OAuth 2.0 flows
✅ Queue vs Topic
✅ Access tiers
✅ Error handling
✅ Performance optimization
```

## 🚀 Last Minute Checklist (Day Before Exam)

- [ ] Know connection string formats (all 7 services)
- [ ] Understand partition key strategy
- [ ] Review OAuth 2.0 authorization code flow
- [ ] Know when to use Queue vs Topic
- [ ] Understand RU pricing in Cosmos DB
- [ ] Review trigger types in Functions
- [ ] Know managed identity vs SAS tokens
- [ ] Understand API permissions & scopes
- [ ] Review consistency levels
- [ ] Know cold start optimization techniques
- [ ] Get good sleep! 😴

---

**Pro Tip**: Practice hands-on in Azure Portal for at least 2-3 hours. Reading isn't enough!

Estimated time to prepare: **4-6 weeks** with 5-10 hours/week study
