import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

/**
 * Dashboard component showing all AZ-204 topics
 * Provides navigation and overview of Azure services
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <header class="header">
        <h1>🚀 AZ-204 Azure Developer Topics</h1>
        <p>Learn and implement Azure services for cloud development</p>
      </header>

      <nav class="breadcrumb">
        <a routerLink="/" class="link">Home</a> / Dashboard
      </nav>

      <section class="topics-grid">
        <article class="topic-card" *ngFor="let topic of topics">
          <div class="card-header">
            <h2>{{ topic.icon }} {{ topic.title }}</h2>
          </div>
          <div class="card-content">
            <p class="description">{{ topic.description }}</p>
            <div class="key-points">
              <strong>Key Points:</strong>
              <ul>
                <li *ngFor="let point of topic.keyPoints">{{ point }}</li>
              </ul>
            </div>
          </div>
          <div class="card-footer">
            <a [routerLink]="topic.route" class="btn-primary">Explore &rarr;</a>
          </div>
        </article>
      </section>

      <section class="exam-tips">
        <h2>💡 AZ-204 Exam Tips</h2>
        <div class="tips-grid">
          <div class="tip-card">
            <strong>Time Management</strong>
            <p>You have 120 minutes for 50-60 questions. Allocate ~2 min per question.</p>
          </div>
          <div class="tip-card">
            <strong>Focus Areas</strong>
            <p>Storage, Functions, App Service, Authentication dominate exam (60%+).</p>
          </div>
          <div class="tip-card">
            <strong>Hands-on Practice</strong>
            <p>Don't just memorize. Implement and deploy real Azure resources.</p>
          </div>
          <div class="tip-card">
            <strong>Code Examples</strong>
            <p>Understand SDK usage patterns, connection strings, and error handling.</p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }

    .header {
      text-align: center;
      color: white;
      margin-bottom: 2rem;
    }

    .header h1 {
      font-size: 2.5rem;
      margin: 0 0 0.5rem 0;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
    }

    .header p {
      font-size: 1.1rem;
      margin: 0;
      opacity: 0.95;
    }

    .breadcrumb {
      margin: 1rem 0 2rem 0;
      text-align: center;
    }

    .breadcrumb .link {
      color: white;
      text-decoration: none;
      opacity: 0.8;
      transition: opacity 0.3s;
    }

    .breadcrumb .link:hover {
      opacity: 1;
    }

    .topics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .topic-card {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .topic-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 12px rgba(0,0,0,0.15);
    }

    .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
    }

    .card-header h2 {
      margin: 0;
      font-size: 1.3rem;
    }

    .card-content {
      padding: 1.5rem;
      flex-grow: 1;
    }

    .description {
      margin: 0 0 1rem 0;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    .key-points {
      margin-top: 1rem;
    }

    .key-points strong {
      display: block;
      margin-bottom: 0.5rem;
    }

    .key-points ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .key-points li {
      padding: 0.3rem 0 0.3rem 1.5rem;
      position: relative;
      font-size: 0.9rem;
    }

    .key-points li:before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #667eea;
      font-weight: bold;
    }

    .card-footer {
      padding: 1rem 1.5rem;
      border-top: 1px solid #eee;
      background: #f9f9f9;
    }

    .btn-primary {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.7rem 1.5rem;
      border-radius: 4px;
      text-decoration: none;
      transition: opacity 0.3s;
      font-weight: 500;
    }

    .btn-primary:hover {
      opacity: 0.9;
    }

    .exam-tips {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }

    .exam-tips h2 {
      margin-top: 0;
      color: #333;
    }

    .tips-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .tip-card {
      background: #f5f5f5;
      padding: 1.5rem;
      border-left: 4px solid #667eea;
      border-radius: 4px;
    }

    .tip-card strong {
      color: #667eea;
      display: block;
      margin-bottom: 0.5rem;
    }

    .tip-card p {
      margin: 0;
      font-size: 0.95rem;
      line-height: 1.5;
    }
  `]
})
export class DashboardComponent implements OnInit {
  topics = [
    {
      icon: '💾',
      title: 'Azure Storage',
      description: 'Blob Storage, Queues, Tables for file and data management',
      keyPoints: [
        'Upload/download files to Blob Storage',
        'Queue-based message processing',
        'NoSQL table storage for key-value data',
        'Access tiers: Hot, Cool, Archive'
      ],
      route: '/storage'
    },
    {
      icon: '🔐',
      title: 'Key Vault',
      description: 'Secure secrets and certificate management',
      keyPoints: [
        'Store API keys and passwords securely',
        'Manage SSL/TLS certificates',
        'Audit secret access',
        'Secret rotation and versioning'
      ],
      route: '/keyvault'
    },
    {
      icon: '📨',
      title: 'Service Bus',
      description: 'Reliable cloud messaging and pub/sub',
      keyPoints: [
        'Queue: Point-to-point messaging',
        'Topic: Publish-subscribe pattern',
        'Message deduplication and ordering',
        'Dead-letter queue for failed messages'
      ],
      route: '/servicebus'
    },
    {
      icon: '🧬',
      title: 'Cosmos DB',
      description: 'Global NoSQL database with multiple APIs',
      keyPoints: [
        'Multi-region replication',
        'SQL, MongoDB, Cassandra APIs',
        'Partition strategies for scaling',
        'Consistency levels and RU pricing'
      ],
      route: '/cosmos'
    },
    {
      icon: '⚡',
      title: 'Azure Functions',
      description: 'Serverless event-driven computing',
      keyPoints: [
        'HTTP, Timer, Blob, Queue triggers',
        'Durable Functions for workflows',
        'Consumption vs Premium vs Dedicated',
        'Cold start optimization'
      ],
      route: '/functions'
    },
    {
      icon: '🔑',
      title: 'Authentication',
      description: 'Entra ID / Azure AD with OAuth 2.0 and MSAL',
      keyPoints: [
        'User authentication flows',
        'Managed Identities for resources',
        'Token acquisition and refresh',
        'Scopes and incremental consent'
      ],
      route: '/auth'
    },
    {
      icon: '📊',
      title: 'App Insights',
      description: 'Monitoring, telemetry, and diagnostics',
      keyPoints: [
        'Performance tracking and metrics',
        'Exception tracking and debugging',
        'Custom events and business metrics',
        'Distributed tracing across services'
      ],
      route: '/appinsights'
    },
    {
      icon: '🐳',
      title: 'Containers & Registry',
      description: 'Docker, Container Registry, AKS deployment',
      keyPoints: [
        'Build and push to ACR',
        'Deploy to App Service or AKS',
        'Image versioning and tags',
        'Container orchestration'
      ],
      route: '/containers'
    }
  ];

  ngOnInit(): void {
    console.log('AZ-204 Dashboard loaded');
  }
}
