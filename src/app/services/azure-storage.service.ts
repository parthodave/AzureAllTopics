import { Injectable } from '@angular/core';
import { BlobServiceClient, BlobClient, ContainerClient } from '@azure/storage-blob';

/**
 * AZ-204 Topic: Azure Storage - Blob Storage
 * 
 * Blob Storage is used for storing unstructured data like documents, images, videos, logs.
 * Common scenarios:
 * - File uploads/downloads
 * - Media streaming
 * - Data backup and archive
 * - Data analysis
 * 
 * Key concepts:
 * - Storage Account: Container for all storage services
 * - Container: Logical grouping of blobs (similar to folders)
 * - Blob: Individual file stored in Azure Storage
 */
@Injectable({
  providedIn: 'root'
})
export class AzureStorageService {
  private blobServiceClient: BlobServiceClient | null = null;

  /**
   * Initialize Blob Service Client
   * In production, use DefaultAzureCredential or ConnectionString from environment
   */
  initializeBlobClient(storageAccountUrl: string, connectionString?: string): void {
    if (connectionString) {
      // Using connection string (Development)
      this.blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
    } else {
      // Using SAS token or managed identity (Production)
      this.blobServiceClient = new BlobServiceClient(
        storageAccountUrl,
        // In real app: new DefaultAzureCredential() or new AzureSasCredential(sasToken)
      );
    }
  }

  /**
   * Upload file to Blob Storage
   * AZ-204 exam: Understand upload scenarios (single file, batch, streaming)
   */
  async uploadFile(
    containerName: string,
    blobName: string,
    data: ArrayBuffer | Blob | string,
  ): Promise<{ uri: string; uploadedAt: Date }> {
    if (!this.blobServiceClient) {
      throw new Error('Blob client not initialized');
    }

    const containerClient = this.blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.upload(data, Buffer.byteLength(data.toString()));

    return {
      uri: blockBlobClient.url,
      uploadedAt: new Date(),
    };
  }

  /**
   * Download blob from storage
   */
  async downloadFile(containerName: string, blobName: string): Promise<Buffer> {
    if (!this.blobServiceClient) {
      throw new Error('Blob client not initialized');
    }

    const containerClient = this.blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    // Download as buffer (useful for file downloads in browser)
    const downloadBlockBlobResponse = await blockBlobClient.download();
    const data = await streamToBuffer(downloadBlockBlobResponse.readableStreamBody!);

    return data;
  }

  /**
   * List blobs in container
   */
  async listBlobs(containerName: string): Promise<string[]> {
    if (!this.blobServiceClient) {
      throw new Error('Blob client not initialized');
    }

    const containerClient = this.blobServiceClient.getContainerClient(containerName);
    const blobs = [];

    for await (const blob of containerClient.listBlobsFlat()) {
      blobs.push(blob.name);
    }

    return blobs;
  }

  /**
   * Delete blob from storage
   */
  async deleteFile(containerName: string, blobName: string): Promise<void> {
    if (!this.blobServiceClient) {
      throw new Error('Blob client not initialized');
    }

    const containerClient = this.blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.delete();
  }

  /**
   * Create container if it doesn't exist
   */
  async createContainerIfNotExists(containerName: string): Promise<void> {
    if (!this.blobServiceClient) {
      throw new Error('Blob client not initialized');
    }

    const containerClient = this.blobServiceClient.getContainerClient(containerName);
    await containerClient.createIfNotExists();
  }

  /**
   * Get blob properties (size, creation date, etc.)
   */
  async getBlobProperties(
    containerName: string,
    blobName: string,
  ): Promise<{ size: number; contentType: string; createdOn: Date }> {
    if (!this.blobServiceClient) {
      throw new Error('Blob client not initialized');
    }

    const containerClient = this.blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    const properties = await blockBlobClient.getProperties();

    return {
      size: properties.contentLength || 0,
      contentType: properties.contentType || 'application/octet-stream',
      createdOn: properties.createdOn || new Date(),
    };
  }
}

/**
 * Helper function to convert stream to buffer
 */
async function streamToBuffer(readableStream: NodeJS.ReadableStream): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    readableStream.on('data', (data) => {
      chunks.push(data instanceof Buffer ? data : Buffer.from(data));
    });
    readableStream.on('end', () => {
      resolve(Buffer.concat(chunks));
    });
    readableStream.on('error', reject);
  });
}
