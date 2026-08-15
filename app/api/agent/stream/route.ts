import { NextRequest } from 'next/server';
import { FilmProject, AgentActivityStep } from '@/types/cinematch';
import { executeCineMatchPipeline } from '@/services/agent/orchestrator';

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const project: FilmProject = {
      id: searchParams.get('projectId') || `proj-${Date.now()}`,
      title: searchParams.get('title') || 'Untitled Film Project',
      genre: searchParams.get('genre') || 'Psychological Thriller',
      subgenre: searchParams.get('subgenre') || 'Speculative Suspense',
      pitch: searchParams.get('pitch') || 'A high-concept film pitch investigating moral and systemic tensions.',
      logline: searchParams.get('logline') || searchParams.get('pitch') || '',
      language: searchParams.get('language') || 'English',
      budgetRange: searchParams.get('budgetRange') || '$5M - $15M',
      targetAudience: searchParams.get('targetAudience') || 'Adults 18-39',
      region: searchParams.get('region') || 'Global',
      releaseFormat: (searchParams.get('releaseFormat') as any) || 'Theatrical',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'Analyzing'
    };

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        const sendEvent = (event: string, data: any) => {
          const payload = JSON.stringify({ type: event, ...data });
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${payload}\n\n`));
          controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
        };

        try {
          // Execute 11-step pipeline with real-time step dispatch
          const report = await executeCineMatchPipeline(project, (step: AgentActivityStep) => {
            sendEvent('step_update', {
              step: step.stepNumber,
              role: step.agentRole.replace(' Agent', ''),
              title: step.title,
              message: step.details,
              timestamp: step.timestamp,
              toolUsed: step.toolUsed
            });
          });

          sendEvent('report_complete', { report });
          controller.close();
        } catch (err: any) {
          sendEvent('pipeline_error', { message: err.message || 'Agent pipeline failed.' });
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive'
      }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const project: FilmProject = body.project || body;

    if (!project.title || (!project.pitch && !project.logline)) {
      return new Response(JSON.stringify({ error: 'Title and pitch or logline are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        const sendEvent = (event: string, data: any) => {
          const payload = JSON.stringify({ type: event, ...data });
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${payload}\n\n`));
          controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
        };

        try {
          // Execute pipeline with real-time step dispatch
          const report = await executeCineMatchPipeline(project, (step: AgentActivityStep) => {
            sendEvent('step_update', {
              step: step.stepNumber,
              role: step.agentRole.replace(' Agent', ''),
              title: step.title,
              message: step.details,
              timestamp: step.timestamp,
              toolUsed: step.toolUsed
            });
          });

          sendEvent('report_complete', { report });
          controller.close();
        } catch (err: any) {
          sendEvent('pipeline_error', { message: err.message || 'Agent pipeline failed.' });
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive'
      }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
