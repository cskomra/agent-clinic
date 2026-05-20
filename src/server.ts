import { createServer, type IncomingMessage, type ServerResponse } from 'http';

import { createMainOperationalFlowHarness, type MainOperationalFlowSeed } from './index';

const DEFAULT_SEED: MainOperationalFlowSeed = {
  role: 'staff',
  dashboardPath: '/dashboard',
  bookingSeed: [{ agentId: 1, staffId: 1, startsAt: '2026-05-20T09:00:00Z', notes: 'Initial visit' }],
  recordsSeed: {
    agents: [{ id: 1, name: 'Agent Nova', status: 'stable' }],
    staff: [{ id: 1, name: 'Dr. Vale', role: 'therapist' }],
    appointments: [{ id: 1, agentId: 1, staffId: 1, startsAt: '2026-05-20T09:00:00Z', notes: 'Initial visit' }],
  },
};

function sendJson(response: ServerResponse, statusCode: number, payload: unknown): void {
  response.statusCode = statusCode;
  response.setHeader('content-type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(payload));
}

function sendHtml(response: ServerResponse, html: string): void {
  response.statusCode = 200;
  response.setHeader('content-type', 'text/html; charset=utf-8');
  response.end(html);
}

async function readJsonBody(request: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];

  for await (const chunk of request) {
    chunks.push(Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  return JSON.parse(raw) as Record<string, unknown>;
}

export function renderUiPage(): string {
  return `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AgentClinic Local UI</title>
  </head>
  <body>
    <h1>AgentClinic Local UI</h1>
    <p>Use the buttons below to exercise operational flows.</p>
    <button id="refresh-dashboard">Refresh Dashboard</button>
    <button id="create-booking">Create Booking</button>
    <button id="update-booking">Update Booking 1</button>
    <button id="create-agent">Create Agent</button>
    <button id="update-staff">Update Staff 1</button>
    <button id="delete-appointment">Delete Appointment 1</button>
    <section id="dashboard-output"></section>
    <pre id="action-output"></pre>
    <script>
      async function callJson(path, method, body) {
        const response = await fetch(path, {
          method,
          headers: { 'content-type': 'application/json' },
          body: body ? JSON.stringify(body) : undefined,
        });

        return response.json();
      }

      async function refreshDashboard() {
        const result = await callJson('/api/dashboard', 'GET');
        document.getElementById('dashboard-output').innerHTML = result.html;
      }

      async function runAction(path, method, body) {
        const result = await callJson(path, method, body);
        document.getElementById('action-output').textContent = result.message || JSON.stringify(result);
      }

      document.getElementById('refresh-dashboard').addEventListener('click', refreshDashboard);
      document.getElementById('create-booking').addEventListener('click', () =>
        runAction('/api/booking', 'POST', {
          agentId: 1,
          staffId: 1,
          startsAt: '2026-05-22T11:00:00Z',
          notes: 'UI created booking',
        }),
      );
      document.getElementById('update-booking').addEventListener('click', () =>
        runAction('/api/booking/1', 'PATCH', { notes: 'UI updated booking' }),
      );
      document.getElementById('create-agent').addEventListener('click', () =>
        runAction('/api/agents', 'POST', { name: 'Agent Ember', status: 'recovering' }),
      );
      document.getElementById('update-staff').addEventListener('click', () =>
        runAction('/api/staff/1', 'PATCH', { role: 'psychiatrist' }),
      );
      document.getElementById('delete-appointment').addEventListener('click', () =>
        runAction('/api/appointments/1', 'DELETE'),
      );

      refreshDashboard();
    </script>
  </body>
</html>
`.trim();
}

export function createUiServer(seed: MainOperationalFlowSeed = DEFAULT_SEED) {
  const harness = createMainOperationalFlowHarness(seed);

  return createServer(async (request, response) => {
    const method = request.method as string;
    const url = new URL(request.url as string, 'http://localhost');

    try {
      if (method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
        sendHtml(response, renderUiPage());
        return;
      }

      if (method === 'GET' && url.pathname === '/api/dashboard') {
        sendJson(response, 200, { html: harness.renderDashboard() });
        return;
      }

      if (method === 'POST' && url.pathname === '/api/booking') {
        const body = await readJsonBody(request);
        const message = harness.createBooking({
          agentId: Number(body.agentId),
          staffId: Number(body.staffId),
          startsAt: String(body.startsAt),
          notes: String(body.notes),
        });
        sendJson(response, 200, { message });
        return;
      }

      if (method === 'PATCH' && /^\/api\/booking\/\d+$/.test(url.pathname)) {
        const id = Number(url.pathname.split('/').at(-1));
        const body = await readJsonBody(request);
        const message = harness.updateBooking(id, {
          agentId: body.agentId === undefined ? undefined : Number(body.agentId),
          staffId: body.staffId === undefined ? undefined : Number(body.staffId),
          startsAt: body.startsAt === undefined ? undefined : String(body.startsAt),
          notes: body.notes === undefined ? undefined : String(body.notes),
        });
        sendJson(response, 200, { message });
        return;
      }

      if (method === 'POST' && url.pathname === '/api/agents') {
        const body = await readJsonBody(request);
        const message = harness.createAgent({
          name: String(body.name),
          status: String(body.status),
        });
        sendJson(response, 200, { message });
        return;
      }

      if (method === 'PATCH' && /^\/api\/staff\/\d+$/.test(url.pathname)) {
        const id = Number(url.pathname.split('/').at(-1));
        const body = await readJsonBody(request);
        const message = harness.updateStaff(id, {
          name: body.name === undefined ? undefined : String(body.name),
          role: body.role === undefined ? undefined : String(body.role),
        });
        sendJson(response, 200, { message });
        return;
      }

      if (method === 'DELETE' && /^\/api\/appointments\/\d+$/.test(url.pathname)) {
        const id = Number(url.pathname.split('/').at(-1));
        const message = harness.deleteAppointment(id);
        sendJson(response, 200, { message });
        return;
      }

      sendJson(response, 404, { error: 'Not found' });
    } catch {
      sendJson(response, 400, { error: 'Invalid request payload' });
    }
  });
}

export function startUiServer(port: number, onStarted: (message: string) => void) {
  const server = createUiServer();

  server.listen(port);
  onStarted(`AgentClinic UI running on http://localhost:${port}`);

  return server;
}
