import { Project } from '@figma2web/core';

// Simplified in-memory database for MVP
// In production, use PostgreSQL with proper migrations
export class DatabaseService {
  private projects: Map<string, Project> = new Map();

  async initialize(): Promise<void> {
    console.log('📦 Database service initialized (in-memory)');
    
    // Create a demo project for testing
    const demoProject: Project = {
      id: 'demo-project-1',
      name: 'Demo Project',
      slug: 'demo-project',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.projects.set(demoProject.id, demoProject);
  }

  async createProject(project: Project): Promise<void> {
    this.projects.set(project.id, project);
  }

  async getProject(id: string): Promise<Project | null> {
    return this.projects.get(id) || null;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<void> {
    const project = this.projects.get(id);
    if (project) {
      this.projects.set(id, { ...project, ...updates });
    }
  }

  async deleteProject(id: string): Promise<void> {
    this.projects.delete(id);
  }
}

// Production PostgreSQL implementation would look like:
/*
export class PostgreSQLDatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL
    });
  }

  async initialize(): Promise<void> {
    // Run migrations
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id UUID PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        published_at TIMESTAMP,
        published_slug VARCHAR(255)
      )
    `);
  }

  async createProject(project: Project): Promise<void> {
    await this.pool.query(
      'INSERT INTO projects (id, name, slug, created_at, updated_at) VALUES ($1, $2, $3, $4, $5)',
      [project.id, project.name, project.slug, project.createdAt, project.updatedAt]
    );
  }

  // ... other methods
}
*/