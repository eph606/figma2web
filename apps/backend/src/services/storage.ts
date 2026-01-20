import { ProjectSnapshot, CompiledSnapshot } from '@figma2web/core';
import fs from 'fs/promises';
import path from 'path';

// Simplified file-based storage for MVP
// In production, use S3 or similar cloud storage
export class StorageService {
  private baseDir = './storage';

  async initialize(): Promise<void> {
    // Create storage directories
    await fs.mkdir(this.baseDir, { recursive: true });
    await fs.mkdir(path.join(this.baseDir, 'snapshots'), { recursive: true });
    await fs.mkdir(path.join(this.baseDir, 'compiled'), { recursive: true });
    await fs.mkdir(path.join(this.baseDir, 'published'), { recursive: true });
    await fs.mkdir(path.join(this.baseDir, 'exports'), { recursive: true });
    
    console.log('💾 Storage service initialized (file-based)');
  }

  async storeSnapshot(projectId: string, snapshot: ProjectSnapshot): Promise<void> {
    const filePath = path.join(this.baseDir, 'snapshots', `${projectId}.json`);
    await fs.writeFile(filePath, JSON.stringify(snapshot, null, 2));
  }

  async getLatestSnapshot(projectId: string): Promise<ProjectSnapshot | null> {
    try {
      const filePath = path.join(this.baseDir, 'snapshots', `${projectId}.json`);
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return null;
    }
  }

  async storeCompiledSnapshot(projectId: string, compiled: CompiledSnapshot): Promise<void> {
    const filePath = path.join(this.baseDir, 'compiled', `${projectId}.json`);
    await fs.writeFile(filePath, JSON.stringify(compiled, null, 2));
  }

  async getCompiledSnapshot(projectId: string): Promise<CompiledSnapshot | null> {
    try {
      const filePath = path.join(this.baseDir, 'compiled', `${projectId}.json`);
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return null;
    }
  }

  async storePublishedSnapshot(slug: string, snapshot: ProjectSnapshot): Promise<void> {
    const filePath = path.join(this.baseDir, 'published', `${slug}.json`);
    await fs.writeFile(filePath, JSON.stringify(snapshot, null, 2));
  }

  async getPublishedSnapshot(slug: string): Promise<ProjectSnapshot | null> {
    try {
      const filePath = path.join(this.baseDir, 'published', `${slug}.json`);
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return null;
    }
  }

  async storeExport(exportId: string, zipBuffer: Buffer): Promise<void> {
    const filePath = path.join(this.baseDir, 'exports', `${exportId}.zip`);
    await fs.writeFile(filePath, zipBuffer);
  }

  async getExport(exportId: string): Promise<Buffer | null> {
    try {
      const filePath = path.join(this.baseDir, 'exports', `${exportId}.zip`);
      return await fs.readFile(filePath);
    } catch (error) {
      return null;
    }
  }

  async storeAsset(assetId: string, buffer: Buffer, contentType: string): Promise<string> {
    const extension = contentType.includes('svg') ? 'svg' : 'png';
    const fileName = `${assetId}.${extension}`;
    const filePath = path.join(this.baseDir, 'assets', fileName);
    
    await fs.mkdir(path.join(this.baseDir, 'assets'), { recursive: true });
    await fs.writeFile(filePath, buffer);
    
    return `/assets/${fileName}`;
  }
}

// Production S3 implementation would look like:
/*
import AWS from 'aws-sdk';

export class S3StorageService {
  private s3: AWS.S3;
  private bucket: string;

  constructor() {
    this.s3 = new AWS.S3({
      region: process.env.AWS_REGION,
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    });
    this.bucket = process.env.S3_BUCKET || 'figma2web-storage';
  }

  async storeSnapshot(projectId: string, snapshot: ProjectSnapshot): Promise<void> {
    await this.s3.putObject({
      Bucket: this.bucket,
      Key: `snapshots/${projectId}.json`,
      Body: JSON.stringify(snapshot),
      ContentType: 'application/json'
    }).promise();
  }

  async getLatestSnapshot(projectId: string): Promise<ProjectSnapshot | null> {
    try {
      const result = await this.s3.getObject({
        Bucket: this.bucket,
        Key: `snapshots/${projectId}.json`
      }).promise();
      
      return JSON.parse(result.Body?.toString() || '');
    } catch (error) {
      return null;
    }
  }

  // ... other methods
}
*/