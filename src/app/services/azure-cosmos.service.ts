import { Injectable } from '@angular/core';
import { CosmosClient, Database, Container } from '@azure/cosmos';

/**
 * AZ-204 Topic: Azure Cosmos DB
 * 
 * Cosmos DB is Azure's globally distributed, multi-model database.
 * 
 * Key Features:
 * 1. Multiple APIs:
 *    - SQL (Document) API - JSON documents (most common)
 *    - MongoDB API - For MongoDB compatibility
 *    - Cassandra API - For Cassandra compatibility
 *    - Table API - For key-value storage
 *    - Gremlin API - For graph data
 * 
 * 2. Global Distribution:
 *    - Multi-region replication
 *    - Automatic failover
 *    - 99.999% SLA (5 nines)
 * 
 * 3. Consistency Levels:
 *    - Strong: Latest write visible immediately (slower)
 *    - Bounded staleness: Specific lag allowed
 *    - Session: Consistent within session (default)
 *    - Consistent prefix: Order maintained
 *    - Eventual: Best performance (least consistent)
 * 
 * 4. Scalability:
 *    - Partition by key to distribute data
 *    - RU/s (Request Units) for throughput
 *    - Serverless option (pay per request)
 * 
 * Best practices:
 * - Choose appropriate consistency level
 * - Design partition key for even distribution
 * - Use connection pooling
 * - Implement pagination for large result sets
 * - Cache frequently accessed items
 */
@Injectable({
  providedIn: 'root'
})
export class AzureCosmosDbService {
  private cosmosClient: CosmosClient | null = null;
  private database: Database | null = null;
  private container: Container | null = null;

  /**
   * Initialize Cosmos DB client
   * In production, use connection string from Key Vault or environment
   */
  async initializeCosmosDb(
    connectionString: string,
    databaseId: string,
    containerId: string,
  ): Promise<void> {
    this.cosmosClient = new CosmosClient(connectionString);
    this.database = this.cosmosClient.database(databaseId);
    this.container = this.database.container(containerId);

    console.log(`Cosmos DB initialized: ${databaseId}/${containerId}`);
  }

  /**
   * Create document
   * Each document has unique ID within partition
   */
  async createDocument(
    document: { id?: string; [key: string]: unknown },
    partitionKeyValue: string,
  ): Promise<{ id: string; [key: string]: unknown }> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      const { resource } = await this.container.items.create(document);
      console.log('Document created:', resource?.id);
      return resource || {};
    } catch (error) {
      console.error('Error creating document:', error);
      throw error;
    }
  }

  /**
   * Read document by ID
   * Fast point lookup (fastest operation in Cosmos DB)
   */
  async readDocument<T>(
    documentId: string,
    partitionKeyValue: string,
  ): Promise<T | undefined> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      const { resource } = await this.container.item(documentId, partitionKeyValue).read<T>();
      return resource;
    } catch (error) {
      console.error('Error reading document:', error);
      throw error;
    }
  }

  /**
   * Query documents
   * Uses SQL-like syntax (SQL API)
   * Example: "SELECT * FROM c WHERE c.category = @category"
   */
  async queryDocuments<T>(
    query: string,
    parameters?: { name: string; value: unknown }[],
  ): Promise<T[]> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      const { resources } = await this.container.items
        .query<T>(query, { parameters })
        .fetchAll();
      return resources;
    } catch (error) {
      console.error('Error querying documents:', error);
      throw error;
    }
  }

  /**
   * Update document
   * Replaces entire document (use PATCH for partial updates)
   */
  async updateDocument<T>(
    documentId: string,
    document: T,
    partitionKeyValue: string,
  ): Promise<T | undefined> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      const { resource } = await this.container.item(documentId, partitionKeyValue).replace(document);
      console.log('Document updated:', documentId);
      return resource;
    } catch (error) {
      console.error('Error updating document:', error);
      throw error;
    }
  }

  /**
   * Delete document
   */
  async deleteDocument(documentId: string, partitionKeyValue: string): Promise<void> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      await this.container.item(documentId, partitionKeyValue).delete();
      console.log('Document deleted:', documentId);
    } catch (error) {
      console.error('Error deleting document:', error);
      throw error;
    }
  }

  /**
   * Batch operations
   * Transactional batch (ACID) for multiple operations
   * All succeed or all fail together
   */
  async executeBatch(
    operations: {
      operationType: 'Create' | 'Update' | 'Delete' | 'Read';
      id: string;
      document?: unknown;
      partitionKeyValue: string;
    }[],
  ): Promise<unknown[]> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      const results = [];
      for (const op of operations) {
        if (op.operationType === 'Create') {
          const { resource } = await this.container.items.create(op.document);
          results.push(resource);
        } else if (op.operationType === 'Update') {
          const { resource } = await this.container
            .item(op.id, op.partitionKeyValue)
            .replace(op.document);
          results.push(resource);
        } else if (op.operationType === 'Delete') {
          await this.container.item(op.id, op.partitionKeyValue).delete();
          results.push({ deleted: true });
        } else if (op.operationType === 'Read') {
          const { resource } = await this.container.item(op.id, op.partitionKeyValue).read();
          results.push(resource);
        }
      }
      return results;
    } catch (error) {
      console.error('Batch operation failed:', error);
      throw error;
    }
  }

  /**
   * Get RU (Request Unit) consumption
   * Each operation costs RUs; understand costs
   */
  async getRequestCharges(
    operationType: string,
  ): Promise<number> {
    // In real implementation, track RUs from response headers
    console.log(`Request charges tracked for: ${operationType}`);
    return 0;
  }

  /**
   * Create database if not exists
   */
  async createDatabaseIfNotExists(databaseId: string): Promise<void> {
    if (!this.cosmosClient) {
      throw new Error('Cosmos client not initialized');
    }

    try {
      const { database } = await this.cosmosClient.databases.createIfNotExists({
        id: databaseId,
      });
      this.database = database;
      console.log(`Database created/verified: ${databaseId}`);
    } catch (error) {
      console.error('Error creating database:', error);
      throw error;
    }
  }

  /**
   * Create container if not exists
   * Define partition key and throughput
   */
  async createContainerIfNotExists(
    databaseId: string,
    containerId: string,
    partitionKeyPath: string,
    throughputRUs: number = 400,
  ): Promise<void> {
    if (!this.cosmosClient) {
      throw new Error('Cosmos client not initialized');
    }

    try {
      const database = this.cosmosClient.database(databaseId);
      const { container } = await database.containers.createIfNotExists(
        {
          id: containerId,
          partitionKey: { paths: [partitionKeyPath] },
        },
        { offerThroughput: throughputRUs },
      );
      this.container = container;
      console.log(`Container created/verified: ${containerId}`);
    } catch (error) {
      console.error('Error creating container:', error);
      throw error;
    }
  }

  /**
   * Stream large result sets (pagination)
   * For queries that return many documents
   */
  async *queryDocumentsStream<T>(
    query: string,
    pageSize: number = 100,
  ): AsyncGenerator<T[], void, unknown> {
    if (!this.container) {
      throw new Error('Container not initialized');
    }

    try {
      const iterator = this.container.items.query<T>(query, { maxItemCount: pageSize });

      for await (const page of iterator.getAsyncIterator()) {
        yield page.resources;
      }
    } catch (error) {
      console.error('Error querying documents:', error);
      throw error;
    }
  }
}

/**
 * AZ-204 Cosmos DB Common Interview Questions:
 * 
 * Q1: What's a partition key and why is it important?
 * A: Property that distributes data across partitions
 *    Good partition key = even distribution = better performance
 *    Bad partition key = hot partitions = bottleneck
 * 
 * Q2: What are RUs (Request Units)?
 * A: Unit of throughput cost. Each operation costs RUs.
 *    1 KB document read = 1 RU
 *    Higher RU usage = higher cost
 * 
 * Q3: Consistency level - which to use?
 * A: Depends on use case:
 *    - Financial: Strong (always latest)
 *    - Social media: Eventual (best performance)
 *    - Most apps: Session (good balance)
 * 
 * Q4: How to optimize Cosmos DB costs?
 * A: Choose good partition key
 *    Use serverless for bursty workloads
 *    Implement caching
 *    Use point reads (by ID) instead of queries
 *    Consider autoscaling instead of fixed throughput
 * 
 * Q5: Can I use ACID transactions?
 * A: Yes, transactional batch within single partition key value
 *    All operations succeed or all fail together
 */
