import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard.component';
import { StorageDemoComponent } from './components/storage-demo.component';

/**
 * AZ-204 Application Routes
 * Navigation structure for Azure topics
 */
export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    data: { title: 'AZ-204 Dashboard' }
  },
  {
    path: 'storage',
    component: StorageDemoComponent,
    data: { title: 'Azure Storage - Blob Storage' }
  },
  // Additional routes for other Azure services
  // TODO: Add components for:
  // - /keyvault - Key Vault demo
  // - /servicebus - Service Bus demo
  // - /cosmos - Cosmos DB demo
  // - /functions - Functions demo
  // - /auth - Authentication demo
  // - /appinsights - Application Insights demo
  // - /containers - Containers & ACR demo

  // Wildcard route for 404
  {
    path: '**',
    redirectTo: ''
  }
];
