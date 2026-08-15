import { NextRequest, NextResponse } from 'next/server';
import { FilmProject } from '@/types/cinematch';
import { executeCineMatchPipeline } from '@/services/agent/orchestrator';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const project: FilmProject = body.project || body;

    if (!project || !project.title || (!project.pitch && !project.logline)) {
      return NextResponse.json(
        { error: 'Film project title and pitch or logline are required for analysis.' },
        { status: 400 }
      );
    }

    // Ensure fallback fields are populated
    const sanitizedProject: FilmProject = {
      id: project.id || `proj-${Date.now()}`,
      title: project.title,
      genre: project.genre || 'Sci-Fi',
      subgenre: project.subgenre || 'Thriller',
      pitch: project.pitch || project.logline || '',
      logline: project.logline || project.pitch || '',
      budgetRange: project.budgetRange || '$4M - $8M',
      targetAudience: project.targetAudience || 'Adults 18-39',
      region: project.region || 'Global',
      language: project.language || 'English',
      releaseFormat: project.releaseFormat || 'Theatrical',
      createdAt: project.createdAt || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'Analyzing',
      scriptFileName: project.scriptFileName,
      scriptContentSnippet: project.scriptContentSnippet,
      tags: project.tags || [project.genre || 'Sci-Fi', project.subgenre || 'Thriller']
    };

    // Execute the complete 11-step agentic pipeline
    const report = await executeCineMatchPipeline(sanitizedProject);

    return NextResponse.json({ report });
  } catch (error: any) {
    console.error('Analysis pipeline failure:', error);
    return NextResponse.json(
      { error: error?.message || 'An error occurred while generating CineMatch film intelligence report.' },
      { status: 500 }
    );
  }
}

