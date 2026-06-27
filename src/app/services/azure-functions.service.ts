import { Injectable } from '@angular/core';

/**
 * AZ-204 Topic: Azure Functions
 * 
 * Serverless computing - write functions without managing infrastructure
 * 
 * Key Concepts:
 * 1. Triggers: What initiates function execution
 *    - HTTP trigger: REST API endpoints
 *    - Timer trigger: Scheduled execution (cron)
 *    - Blob trigger: When file uploaded to storage
 *    - Queue trigger: When message arrives in queue
 *    - Event Hub trigger: Stream processing
 *    - Cosmos DB trigger: When data changes
 * 
 * 2. Bindings: Input/output connections
 *    - Input binding: Read from service (Blob, Queue, Cosmos DB, etc.)
 *    - Output binding: Write to service
 *    - Simplifies code (no explicit SDK calls needed)
 * 
 * 3. Hosting Plans:
 *    - Consumption: Pay per execution (true serverless)
 *    - Premium: Dedicated resources with isolation
 *    - Dedicated (App Service): Full control, always running
 * 
 * 4. Programming Models:
 *    - Isolated worker model: Out-of-process, uses modern .NET
 *    - In-process model: Deprecated, being phased out
 * 
 * 5. Durable Functions: For complex workflows
 *    - Orchestration: Coordinate multiple functions
 *    - Entities: Stateful actors
 *    - Reliable execution with automatic retry
 * 
 * Best practices:
 * - Keep functions small and focused (single responsibility)
 * - Use bindings instead of SDK clients
 * - Handle errors gracefully
 * - Implement idempotency (safe to retry)
 * - Monitor with Application Insights
 * - Use managed identity for authentication
 * - Optimize cold starts
 */
@Injectable({
  providedIn: 'root'
})
export class AzureFunctionsService {
  private functionAppUrl: string = '';

  /**
   * Initialize Functions service
   * Connect to deployed Azure Functions
   */
  initializeFunctionsApp(functionAppUrl: string): void {
    this.functionAppUrl = functionAppUrl;
    console.log(`Azure Functions initialized: ${functionAppUrl}`);
  }

  /**
   * Invoke HTTP-triggered function
   * Returns result directly or async operation ID
   */
  async invokeHttpFunction<T>(
    functionName: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST',
    data?: unknown,
    headers?: Record<string, string>,
  ): Promise<T> {
    const url = `${this.functionAppUrl}/api/${functionName}`;

    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      };

      if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
      }

      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`Function call failed: ${response.statusText}`);
      }

      const result = await response.json();
      return result as T;
    } catch (error) {
      console.error(`Error invoking function ${functionName}:`, error);
      throw error;
    }
  }

  /**
   * Invoke durable function orchestrator
   * Gets instance status and can wait for completion
   */
  async invokeOrchestrationFunction(
    orchestrationName: string,
    data: unknown,
  ): Promise<{ instanceId: string; statusQueryGetUri: string }> {
    const url = `${this.functionAppUrl}/api/orchestrators/${orchestrationName}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Orchestration invocation failed: ${response.statusText}`);
      }

      // Returns instance ID and status query URI
      const result = await response.json();
      return result;
    } catch (error) {
      console.error(`Error invoking orchestration ${orchestrationName}:`, error);
      throw error;
    }
  }

  /**
   * Get durable function status
   * Check if orchestration is running, completed, etc.
   */
  async getOrchestrationStatus(
    instanceId: string,
  ): Promise<{
    name: string;
    instanceId: string;
    runtimeStatus: 'Running' | 'Completed' | 'Failed' | 'Terminated' | 'Pending';
    input: unknown;
    output: unknown;
    createdTime: string;
    lastUpdatedTime: string;
  }> {
    const url = `${this.functionAppUrl}/runtime/webhooks/durabletask/instances/${instanceId}`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to get status: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Error getting orchestration status:`, error);
      throw error;
    }
  }

  /**
   * Wait for durable function to complete
   * Poll with backoff until completion
   */
  async waitForOrchestrationCompletion(
    instanceId: string,
    maxWaitMs: number = 300000, // 5 minutes default
  ): Promise<unknown> {
    const startTime = Date.now();
    const pollIntervalMs = 2000; // Start with 2 second polls

    while (Date.now() - startTime < maxWaitMs) {
      const status = await this.getOrchestrationStatus(instanceId);

      if (status.runtimeStatus === 'Completed') {
        return status.output;
      }

      if (status.runtimeStatus === 'Failed' || status.runtimeStatus === 'Terminated') {
        throw new Error(`Orchestration ${status.runtimeStatus}: ${status.output}`);
      }

      // Exponential backoff (up to 10 seconds between polls)
      await this.delay(Math.min(pollIntervalMs * 1.5, 10000));
    }

    throw new Error(`Orchestration timeout after ${maxWaitMs}ms`);
  }

  /**
   * Terminate durable orchestration
   * Stop long-running process
   */
  async terminateOrchestration(
    instanceId: string,
    reason?: string,
  ): Promise<void> {
    const url = `${this.functionAppUrl}/runtime/webhooks/durabletask/instances/${instanceId}/terminate`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason }),
      });

      if (!response.ok) {
        throw new Error(`Termination failed: ${response.statusText}`);
      }

      console.log(`Orchestration ${instanceId} terminated`);
    } catch (error) {
      console.error(`Error terminating orchestration:`, error);
      throw error;
    }
  }

  /**
   * Helper: Delay function for polling
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

/**
 * AZ-204 Azure Functions Common Interview Questions:
 * 
 * Q1: What's the difference between triggers and bindings?
 * A: Trigger: Causes function to run (one per function)
 *    Binding: Input/output data connection (multiple per function)
 * 
 * Q2: When would you use Durable Functions?
 * A: Complex workflows that need:
 *    - Orchestration of multiple steps
 *    - Error handling and retries
 *    - Human interaction/approval steps
 *    - Long-running operations
 * 
 * Q3: How to optimize cold starts?
 * A: Use Premium or Dedicated plans
 *    Minimize dependencies
 *    Use container pre-warming
 *    Keep functions small
 * 
 * Q4: How do you handle secrets in Functions?
 * A: Use Key Vault and managed identity
 *    Reference secrets in local.settings.json (dev)
 *    Never hardcode secrets
 * 
 * Q5: What's idempotency and why important?
 * A: Function can be safely called multiple times with same result
 *    Important because Azure may retry on failures
 *    Example: Implement duplicate detection for messages
 * 
 * Q6: Hosting plan comparison?
 * A: Consumption: Cheapest for bursty workloads, cold starts
 *    Premium: Dedicated resources, pre-warmed instances
 *    Dedicated: Always running, most control
 */
