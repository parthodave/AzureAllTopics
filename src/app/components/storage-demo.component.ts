import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AzureStorageService } from '../services/azure-storage.service';

/**
 * Demo component for Azure Blob Storage
 * Shows how to upload, download, list, and delete files
 */
@Component({
  selector: 'app-storage-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <header class="header">
        <h1>💾 Azure Blob Storage Demo</h1>
        <p>Learn to work with files in the cloud</p>
      </header>

      <nav class="breadcrumb">
        <a href="/" class="link">Home</a> / Storage
      </nav>

      <section class="content">
        <article class="explanation">
          <h2>Understanding Azure Blob Storage</h2>
          <p>Blob Storage is Azure's solution for storing massive amounts of unstructured data like:</p>
          <ul>
            <li><strong>Documents:</strong> PDFs, Word files, Excel sheets</li>
            <li><strong>Media:</strong> Images, videos, audio files</li>
            <li><strong>Backups:</strong> Database backups, VM snapshots</li>
            <li><strong>Logs:</strong> Application logs, diagnostics</li>
          </ul>

          <h3>Key Concepts</h3>
          <div class="concept-grid">
            <div class="concept">
              <strong>Storage Account</strong>
              <p>Container for all your data; includes Blobs, Files, Tables, Queues</p>
            </div>
            <div class="concept">
              <strong>Container</strong>
              <p>Similar to folder; logical grouping of blobs</p>
            </div>
            <div class="concept">
              <strong>Blob</strong>
              <p>Individual file; stored as binary large object</p>
            </div>
            <div class="concept">
              <strong>Access Tiers</strong>
              <p>Hot (frequent), Cool (30 days), Archive (6 months+) - affects cost</p>
            </div>
          </div>

          <h3>AZ-204 Exam Focus</h3>
          <ul class="exam-points">
            <li>Upload files and generate SAS URLs for shared access</li>
            <li>Download blobs and handle streaming for large files</li>
            <li>Use connection strings and managed identity authentication</li>
            <li>Understand access tiers and their use cases</li>
            <li>Implement retry logic and error handling</li>
            <li>Know blob properties (size, content type, creation date)</li>
          </ul>
        </article>

        <article class="demo-section">
          <h2>Interactive Demo</h2>

          <div class="demo-form">
            <div class="form-group">
              <label for="containerName">Container Name:</label>
              <input
                id="containerName"
                type="text"
                [(ngModel)]="containerName"
                placeholder="e.g., my-documents"
              />
            </div>

            <div class="form-group">
              <label for="blobName">Blob Name:</label>
              <input
                id="blobName"
                type="text"
                [(ngModel)]="blobName"
                placeholder="e.g., document.pdf"
              />
            </div>

            <div class="form-group">
              <label for="fileInput">Select File to Upload:</label>
              <input
                id="fileInput"
                type="file"
                #fileInput
                (change)="onFileSelected($event)"
              />
              <small *ngIf="selectedFile">File: {{ selectedFile.name }}</small>
            </div>

            <div class="button-group">
              <button (click)="uploadFile()" class="btn btn-primary" [disabled]="!selectedFile">
                📤 Upload File
              </button>
              <button (click)="downloadFile()" class="btn btn-secondary">
                📥 Download File
              </button>
              <button (click)="listBlobs()" class="btn btn-secondary">
                📋 List Files
              </button>
              <button (click)="deleteFile()" class="btn btn-danger">
                🗑️ Delete File
              </button>
            </div>
          </div>

          <div class="status-messages">
            <div *ngIf="successMessage" class="message success">
              ✅ {{ successMessage }}
            </div>
            <div *ngIf="errorMessage" class="message error">
              ❌ {{ errorMessage }}
            </div>
            <div *ngIf="isLoading" class="message info">
              ⏳ Loading...
            </div>
          </div>

          <div *ngIf="blobsList.length > 0" class="blobs-list">
            <h3>Files in Container</h3>
            <table>
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Size</th>
                  <th>Type</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let blob of blobsList">
                  <td>{{ blob.name }}</td>
                  <td>{{ blob.size }} KB</td>
                  <td>{{ blob.type }}</td>
                  <td>{{ blob.created | date: 'short' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article class="code-section">
          <h2>Code Examples</h2>
          <div class="code-block">
            <p><strong>Upload file to Blob Storage</strong></p>
            <pre><code>{{ uploadCodeExample }}</code></pre>
          </div>

          <div class="code-block">
            <p><strong>Download file from Blob Storage</strong></p>
            <pre><code>{{ downloadCodeExample }}</code></pre>
          </div>

          <div class="code-block">
            <p><strong>List blobs in container</strong></p>
            <pre><code>{{ listCodeExample }}</code></pre>
          </div>
        </article>
      </section>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 1rem;
    }

    .header {
      text-align: center;
      padding: 2rem 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 8px;
      margin-bottom: 2rem;
    }

    .header h1 { margin: 0 0 0.5rem 0; }
    .header p { margin: 0; opacity: 0.9; }

    .breadcrumb {
      margin-bottom: 2rem;
      font-size: 0.9rem;
    }

    .breadcrumb .link {
      color: #667eea;
      text-decoration: none;
    }

    .breadcrumb .link:hover { text-decoration: underline; }

    article {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h2 { color: #333; margin-top: 0; }
    h3 { color: #555; margin-top: 1.5rem; }

    .concept-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin: 1rem 0;
    }

    .concept {
      background: #f5f5f5;
      padding: 1rem;
      border-left: 4px solid #667eea;
      border-radius: 4px;
    }

    .concept strong { color: #667eea; }
    .concept p { margin: 0.5rem 0 0 0; font-size: 0.9rem; }

    .exam-points {
      background: #fff3cd;
      padding: 1rem 1rem 1rem 2rem;
      border-radius: 4px;
      border-left: 4px solid #ffc107;
      margin: 1rem 0;
    }

    .exam-points li { margin: 0.5rem 0; }

    .demo-form {
      background: #f9f9f9;
      padding: 1.5rem;
      border-radius: 4px;
      margin: 1.5rem 0;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #333;
    }

    .form-group input {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 0.9rem;
    }

    .form-group small {
      display: block;
      margin-top: 0.25rem;
      color: #666;
    }

    .button-group {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-top: 1rem;
    }

    .btn {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 4px;
      font-size: 0.9rem;
      cursor: pointer;
      transition: opacity 0.3s;
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn:hover:not(:disabled) {
      opacity: 0.8;
    }

    .status-messages {
      margin: 1rem 0;
    }

    .message {
      padding: 1rem;
      border-radius: 4px;
      margin-bottom: 0.5rem;
    }

    .message.success {
      background: #d4edda;
      border-left: 4px solid #28a745;
      color: #155724;
    }

    .message.error {
      background: #f8d7da;
      border-left: 4px solid #dc3545;
      color: #721c24;
    }

    .message.info {
      background: #d1ecf1;
      border-left: 4px solid #17a2b8;
      color: #0c5460;
    }

    .blobs-list {
      margin-top: 2rem;
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #ddd;
    }

    th {
      background: #f5f5f5;
      padding: 0.75rem;
      text-align: left;
      font-weight: 600;
      border-bottom: 2px solid #ddd;
    }

    td {
      padding: 0.75rem;
      border-bottom: 1px solid #ddd;
    }

    tr:hover { background: #f9f9f9; }

    .code-section {
      margin-top: 2rem;
    }

    .code-block {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 4px;
      margin-bottom: 1rem;
      border-left: 4px solid #667eea;
    }

    .code-block p {
      margin: 0 0 0.5rem 0;
      font-weight: 500;
    }

    pre {
      background: #282c34;
      color: #abb2bf;
      padding: 1rem;
      border-radius: 4px;
      overflow-x: auto;
      margin: 0;
    }

    code {
      font-family: 'Courier New', monospace;
      font-size: 0.85rem;
      line-height: 1.5;
    }
  `]
})
export class StorageDemoComponent implements OnInit {
  containerName = 'demo-container';
  blobName = 'sample-file.txt';
  selectedFile: File | null = null;
  blobsList: any[] = [];
  successMessage = '';
  errorMessage = '';
  isLoading = false;

  uploadCodeExample = `// Upload file
const containerClient = blobServiceClient.getContainerClient('mycontainer');
const blockBlobClient = containerClient.getBlockBlobClient('myfile.txt');
await blockBlobClient.upload(fileContent, fileContent.length);`;

  downloadCodeExample = `// Download file
const blockBlobClient = containerClient.getBlockBlobClient('myfile.txt');
const downloadBlockBlobResponse = await blockBlobClient.download();
const data = await streamToBuffer(downloadBlockBlobResponse.readableStreamBody);`;

  listCodeExample = `// List blobs
const blobs = containerClient.listBlobsFlat();
for await (const blob of blobs) {
  console.log(blob.name);
}`;

  constructor(private storageService: AzureStorageService) {}

  ngOnInit(): void {
    console.log('Storage Demo loaded');
    // In real app: initialize storage service with connection string
    // this.storageService.initializeBlobClient('https://myaccount.blob.core.windows.net', connectionString);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  async uploadFile(): Promise<void> {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select a file first';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      // In real app: await this.storageService.uploadFile(this.containerName, this.blobName, this.selectedFile);
      this.successMessage = `File "${this.selectedFile.name}" uploaded successfully!`;
      this.selectedFile = null;
    } catch (error) {
      this.errorMessage = `Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      this.isLoading = false;
    }
  }

  async downloadFile(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      // In real app: await this.storageService.downloadFile(this.containerName, this.blobName);
      this.successMessage = `File "${this.blobName}" downloaded successfully!`;
    } catch (error) {
      this.errorMessage = `Download failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      this.isLoading = false;
    }
  }

  async listBlobs(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      // In real app: const blobs = await this.storageService.listBlobs(this.containerName);
      // Mock data for demo
      this.blobsList = [
        { name: 'document1.pdf', size: 250, type: 'pdf', created: new Date() },
        { name: 'image.jpg', size: 1024, type: 'image', created: new Date() },
      ];
      this.successMessage = `Found ${this.blobsList.length} files in container`;
    } catch (error) {
      this.errorMessage = `List failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      this.isLoading = false;
    }
  }

  async deleteFile(): Promise<void> {
    if (!confirm(`Delete "${this.blobName}"? This cannot be undone.`)) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      // In real app: await this.storageService.deleteFile(this.containerName, this.blobName);
      this.successMessage = `File "${this.blobName}" deleted successfully!`;
    } catch (error) {
      this.errorMessage = `Delete failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
    } finally {
      this.isLoading = false;
    }
  }
}
