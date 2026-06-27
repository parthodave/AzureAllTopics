import { Injectable } from '@angular/core';

/**
 * AZ-204 Topic: Application Insights
 * 
 * Application Insights is Azure's monitoring and diagnostics service.
 * 
 * Key Features:
 * 1. Telemetry Collection:
 *    - Request tracking (performance metrics)
 *    - Exception tracking (errors and stack traces)
 *    - Custom events (business metrics)
 *    - Dependency tracking (external service calls)
 * 
 * 2. Analytics:
 *    - Query logs with KQL (Kusto Query Language)
 *    - Performance monitoring
 *    - Failure analysis
 *    - User behavior analytics
 * 
 * 3. Alerting:
 *    - Alert on performance degradation
 *    - Alert on failed requests
 *    - Smart detection (anomalies)
 * 
 * 4. Integration:
 *    - Works with Azure App Service
 *    - Azure Functions
 *    - Container apps
 *    - Any application that sends telemetry
 * 
 * Best practices:
 * - Use instrumentation keys or connection strings securely
 * - Track meaningful events for business metrics
 * - Set up alerts for critical issues
 * - Use sampling for high-volume applications (cost optimization)
 * - Correlate requests across services (distributed tracing)
 */
@Injectable({
  providedIn: 'root'
})
export class ApplicationInsightsService {
  private instrumentationKey: string = '';
  private appInsightsClient: any = null; // Would be TelemetryClient in real app

  /**
   * Initialize Application Insights
   * In production: npm install @azure/monitor-opentelemetry
   */
  initialize(instrumentationKey: string): void {
    this.instrumentationKey = instrumentationKey;
    console.log(`Application Insights initialized with key: ${instrumentationKey}`);

    // In real app with OpenTelemetry:
    // const { useAzureMonitor } = require("@azure/monitor-opentelemetry");
    // useAzureMonitor({ connectionString: `InstrumentationKey=${instrumentationKey}` });
  }

  /**
   * Track custom event
   * Use for business metrics (user actions, feature usage, etc.)
   *
   * Example: When user clicks "Purchase" button
   */
  trackEvent(
    eventName: string,
    properties?: Record<string, string>,
    measurements?: Record<string, number>,
  ): void {
    console.log(`Event tracked: ${eventName}`, properties, measurements);

    // Real implementation:
    // this.appInsightsClient.trackEvent({
    //   name: eventName,
    //   properties: properties,
    //   measurements: measurements
    // });
  }

  /**
   * Track page view
   * Automatically tracked for route changes
   */
  trackPageView(
    name: string,
    url?: string,
    properties?: Record<string, string>,
  ): void {
    console.log(`Page view tracked: ${name}`, url);

    // Real implementation:
    // this.appInsightsClient.trackPageView({
    //   name: name,
    //   url: url,
    //   properties: properties
    // });
  }

  /**
   * Track exception/error
   * Captures error information for debugging
   */
  trackException(
    exception: Error,
    severityLevel: 'critical' | 'error' | 'warning' | 'information' = 'error',
    properties?: Record<string, string>,
  ): void {
    console.error(`Exception tracked: ${exception.message}`, exception);

    // Real implementation:
    // this.appInsightsClient.trackException({
    //   exception: exception,
    //   severityLevel: severityLevel,
    //   properties: properties
    // });
  }

  /**
   * Track trace/log message
   * Use for diagnostic logging
   */
  trackTrace(
    message: string,
    severityLevel: 'verbose' | 'information' | 'warning' | 'error' = 'information',
    properties?: Record<string, string>,
  ): void {
    console.log(`Trace: ${message}`, properties);

    // Real implementation:
    // this.appInsightsClient.trackTrace({
    //   message: message,
    //   severityLevel: severityLevel,
    //   properties: properties
    // });
  }

  /**
   * Track metric (numeric measurement)
   * Use for performance metrics (response time, memory usage, etc.)
   */
  trackMetric(
    name: string,
    value: number,
    properties?: Record<string, string>,
  ): void {
    console.log(`Metric tracked: ${name} = ${value}`);

    // Real implementation:
    // this.appInsightsClient.trackMetric({
    //   name: name,
    //   value: value,
    //   properties: properties
    // });
  }

  /**
   * Track dependency call (external service)
   * Tracks calls to databases, HTTP services, etc.
   */
  trackDependency(
    dependencyName: string,
    dependencyType: string,
    target: string,
    duration: number,
    success: boolean,
    resultCode?: string,
  ): void {
    console.log(
      `Dependency tracked: ${dependencyName} (${dependencyType}) to ${target} - ${duration}ms`,
    );

    // Real implementation:
    // this.appInsightsClient.trackDependency({
    //   target: target,
    //   name: dependencyName,
    //   duration: duration,
    //   resultCode: resultCode,
    //   success: success,
    //   dependencyTypeName: dependencyType
    // });
  }

  /**
   * Set authenticated user context
   * Helps identify which user encountered issues
   */
  setAuthenticatedUserContext(userId: string, accountId?: string): void {
    console.log(`User context set: ${userId}`);

    // Real implementation:
    // this.appInsightsClient.setAuthenticatedUserContext(userId, accountId);
  }

  /**
   * Clear authenticated user context (on logout)
   */
  clearAuthenticatedUserContext(): void {
    console.log('User context cleared');

    // Real implementation:
    // this.appInsightsClient.clearAuthenticatedUserContext();
  }

  /**
   * Set custom property on all telemetry
   * Useful for environment, version, tenant ID, etc.
   */
  setCustomProperty(propertyName: string, propertyValue: string): void {
    console.log(`Custom property set: ${propertyName} = ${propertyValue}`);

    // Real implementation:
    // this.appInsightsClient.context.application.ver = propertyValue;
    // or use custom dimensions
  }

  /**
   * Track API request performance
   * Useful wrapper for HTTP calls
   */
  async trackHttpRequest<T>(
    method: string,
    url: string,
    makeRequest: () => Promise<T>,
  ): Promise<T> {
    const startTime = performance.now();
    const startMark = `http-${method}-${Date.now()}`;

    try {
      performance.mark(startMark);
      const result = await makeRequest();
      const duration = performance.now() - startTime;

      this.trackDependency(
        `${method} ${url}`,
        'HTTP',
        new URL(url).hostname,
        duration,
        true,
        '200',
      );

      return result;
    } catch (error) {
      const duration = performance.now() - startTime;
      this.trackDependency(
        `${method} ${url}`,
        'HTTP',
        new URL(url).hostname,
        duration,
        false,
        '500',
      );

      if (error instanceof Error) {
        this.trackException(error);
      }
      throw error;
    }
  }

  /**
   * Flush telemetry (ensure all data is sent to Application Insights)
   * Important before unloading page
   */
  flush(): Promise<void> {
    console.log('Flushing telemetry...');

    // Real implementation:
    // return new Promise(resolve => {
    //   this.appInsightsClient.flush(() => resolve());
    // });

    return Promise.resolve();
  }
}

/**
 * AZ-204 Application Insights Common Questions:
 * 
 * Q1: What's the difference between Application Insights and Azure Monitor?
 * A: App Insights is for application-level monitoring
 *    Azure Monitor is broader platform monitoring (includes VMs, databases, etc.)
 * 
 * Q2: How do you track custom metrics?
 * A: Use trackEvent() for business events or trackMetric() for numeric measurements
 * 
 * Q3: What's dependency tracking?
 * A: Tracks calls to external services (databases, APIs, queues)
 *    Shows if slowness is in your code or dependencies
 * 
 * Q4: How to reduce costs with Application Insights?
 * A: Use sampling (only send % of telemetry)
 *    Filter out non-critical events
 *    Set retention period appropriately
 * 
 * Q5: How do you correlate requests across microservices?
 * A: Use correlation IDs (trace ID) in request headers
 *    Track the same correlation ID across service calls
 * 
 * Q6: What's distributed tracing?
 * A: Following a request through multiple services/components
 *    Helps identify which service caused delays
 */
