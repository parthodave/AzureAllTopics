import { Injectable } from '@angular/core';
import {
  ServiceBusClient,
  ServiceBusReceiver,
  ServiceBusSender,
  ServiceBusMessage,
} from '@azure/service-bus';

/**
 * AZ-204 Topic: Azure Service Bus
 * 
 * Service Bus provides reliable cloud-based messaging service.
 * 
 * Key Concepts:
 * - Queue: Point-to-point communication (one sender, one receiver)
 * - Topic: Publish-Subscribe (one sender, multiple receivers via subscriptions)
 * - Deadletter Queue: Messages that cannot be processed
 * - Session: Ordered message processing for a specific session ID
 * 
 * Use cases:
 * - Decouple application components
 * - Load leveling (handle traffic spikes)
 * - Guarantee message ordering
 * - Complex routing and transformation
 * 
 * Differences from other Azure services:
 * - Event Hubs: For high-volume event streaming (millions of events/sec)
 * - Service Bus: For reliable transactional messaging
 * - Storage Queues: Simple, low-cost queue service
 */
@Injectable({
  providedIn: 'root'
})
export class AzureServiceBusService {
  private serviceBusClient: ServiceBusClient | null = null;

  /**
   * Initialize Service Bus Client
   * In production, use connection string from environment variables or Key Vault
   */
  initializeServiceBus(connectionString: string): void {
    this.serviceBusClient = new ServiceBusClient(connectionString);
  }

  /**
   * Send message to Queue
   * 
   * AZ-204 exam: Understand message properties (body, contentType, label, sessionId, etc.)
   */
  async sendQueueMessage(
    queueName: string,
    message: {
      body: string;
      contentType?: string;
      label?: string;
      sessionId?: string; // For sessions/ordered processing
      userProperties?: Record<string, unknown>; // Custom properties
    },
  ): Promise<void> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const sender: ServiceBusSender = this.serviceBusClient.createSender(queueName);

    try {
      const serviceBusMessage: ServiceBusMessage = {
        body: message.body,
        contentType: message.contentType || 'application/json',
        label: message.label,
        sessionId: message.sessionId,
        userProperties: message.userProperties,
      };

      await sender.sendMessages(serviceBusMessage);
      console.log(`Message sent to queue '${queueName}'`);
    } finally {
      await sender.close();
    }
  }

  /**
   * Send message to Topic
   * Messages are published to topic; subscribers receive via subscriptions
   */
  async publishToTopic(
    topicName: string,
    message: {
      body: string;
      contentType?: string;
      label?: string;
      userProperties?: Record<string, unknown>;
    },
  ): Promise<void> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const sender: ServiceBusSender = this.serviceBusClient.createSender(topicName);

    try {
      const serviceBusMessage: ServiceBusMessage = {
        body: message.body,
        contentType: message.contentType || 'application/json',
        label: message.label,
        userProperties: message.userProperties,
      };

      await sender.sendMessages(serviceBusMessage);
      console.log(`Message published to topic '${topicName}'`);
    } finally {
      await sender.close();
    }
  }

  /**
   * Receive message from Queue (single message)
   * Message is locked for the lock duration (default 60 seconds)
   */
  async receiveQueueMessage(
    queueName: string,
    maxWaitTimeInMs: number = 10000,
  ): Promise<ServiceBusMessage | null> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const receiver: ServiceBusReceiver = this.serviceBusClient.createReceiver(queueName);

    try {
      const messages = await receiver.receiveMessages(1, {
        maxWaitTimeInMs,
      });

      if (messages.length > 0) {
        const message = messages[0];
        // Always complete or abandon the message when done
        // If not completed, message goes back to queue after lock expires
        return message;
      }

      return null;
    } finally {
      await receiver.close();
    }
  }

  /**
   * Complete message (acknowledge receipt and processing)
   * Important: Must do this after successfully processing the message
   */
  async completeMessage(
    queueName: string,
    message: ServiceBusMessage,
  ): Promise<void> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const receiver: ServiceBusReceiver = this.serviceBusClient.createReceiver(queueName);

    try {
      await receiver.completeMessage(message);
      console.log('Message completed');
    } finally {
      await receiver.close();
    }
  }

  /**
   * Abandon message (put it back in queue for reprocessing)
   * Useful when processing fails and you want to retry
   */
  async abandonMessage(
    queueName: string,
    message: ServiceBusMessage,
  ): Promise<void> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const receiver: ServiceBusReceiver = this.serviceBusClient.createReceiver(queueName);

    try {
      await receiver.abandonMessage(message);
      console.log('Message abandoned and returned to queue');
    } finally {
      await receiver.close();
    }
  }

  /**
   * Dead-letter a message (move to deadletter queue)
   * Use when message cannot be processed after retries
   */
  async deadLetterMessage(
    queueName: string,
    message: ServiceBusMessage,
    reason?: string,
  ): Promise<void> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const receiver: ServiceBusReceiver = this.serviceBusClient.createReceiver(queueName);

    try {
      await receiver.deadLetterMessage(message, {
        deadLetterReason: reason,
      });
      console.log('Message moved to deadletter queue');
    } finally {
      await receiver.close();
    }
  }

  /**
   * Receive messages from Topic Subscription
   */
  async receiveSubscriptionMessage(
    topicName: string,
    subscriptionName: string,
    maxWaitTimeInMs: number = 10000,
  ): Promise<ServiceBusMessage | null> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const receiver: ServiceBusReceiver = this.serviceBusClient.createReceiver(
      topicName,
      subscriptionName,
    );

    try {
      const messages = await receiver.receiveMessages(1, {
        maxWaitTimeInMs,
      });

      return messages.length > 0 ? messages[0] : null;
    } finally {
      await receiver.close();
    }
  }

  /**
   * Set up message processor for continuous receiving
   * Automatically processes messages and handles lock renewal
   */
  async processQueueMessages(
    queueName: string,
    onMessage: (message: ServiceBusMessage) => Promise<void>,
    onError: (error: Error) => void,
  ): Promise<void> {
    if (!this.serviceBusClient) {
      throw new Error('Service Bus client not initialized');
    }

    const receiver: ServiceBusReceiver = this.serviceBusClient.createReceiver(queueName);

    try {
      await receiver.subscribe({
        processMessage: onMessage,
        processError: onError,
      });
    } catch (error) {
      console.error('Error in message processor:', error);
      throw error;
    }
  }
}

/**
 * AZ-204 Service Bus Common Interview Questions:
 * 
 * Q1: Queue vs Topic - when to use each?
 * A: Queue for point-to-point; Topic for pub/sub with multiple subscribers.
 * 
 * Q2: What happens if you don't complete a message?
 * A: After lock duration expires, message goes back to queue for retry.
 * 
 * Q3: How do you ensure messages are processed in order?
 * A: Enable sessions and use sessionId; messages with same sessionId are processed sequentially.
 * 
 * Q4: What's deadletter queue used for?
 * A: Storing messages that failed processing after max retries.
 * 
 * Q5: Service Bus vs Event Hubs vs Storage Queues?
 * A: Service Bus = reliable transactional messaging
 *    Event Hubs = high-volume event streaming
 *    Storage Queues = simple, low-cost alternative
 */
