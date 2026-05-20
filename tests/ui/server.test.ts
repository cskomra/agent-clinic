import { request } from 'http';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { createUiServer, renderUiPage, startUiServer } from '../../src/server';

interface HttpResponse {
  statusCode: number;
  body: string;
  headers: Record<string, string | string[] | undefined>;
}

const activeServers: Array<ReturnType<typeof createUiServer>> = [];

function listen(server: ReturnType<typeof createUiServer>): Promise<number> {
  activeServers.push(server);

  return new Promise((resolve) => {
    server.listen(0, () => {
      const address = server.address();
      if (address && typeof address === 'object') {
        resolve(address.port);
      }
    });
  });
}

function httpRequest(
  port: number,
  method: string,
  path: string,
  body?: Record<string, unknown> | string,
): Promise<HttpResponse> {
  return new Promise((resolve, reject) => {
    const payload = typeof body === 'string' ? body : body ? JSON.stringify(body) : undefined;

    const req = request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: payload ? { 'content-type': 'application/json' } : undefined,
      },
      (res) => {
        const chunks: Buffer[] = [];

        res.on('data', (chunk) => {
          chunks.push(Buffer.from(chunk));
        });

        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            body: Buffer.concat(chunks).toString('utf8'),
            headers: res.headers,
          });
        });
      },
    );

    req.on('error', reject);

    if (payload) {
      req.write(payload);
    }

    req.end();
  });
}

afterEach(async () => {
  await Promise.all(
    activeServers.map(
      (server) =>
        new Promise<void>((resolve, reject) => {
          server.close((err) => {
            if (err) {
              reject(err);
              return;
            }
            resolve();
          });
        }),
    ),
  );

  activeServers.length = 0;
});

describe('UI server', () => {
  it('renders the UI page content', async () => {
    const server = createUiServer();
    const port = await listen(server);

    const response = await httpRequest(port, 'GET', '/');

    expect(response.statusCode).toBe(200);
    expect(response.headers['content-type']).toContain('text/html');
    expect(response.body).toContain('AgentClinic Local UI');
  });

  it('renders the same UI at /index.html and exposes dashboard html', async () => {
    const server = createUiServer();
    const port = await listen(server);

    const indexResponse = await httpRequest(port, 'GET', '/index.html');
    const dashboardResponse = await httpRequest(port, 'GET', '/api/dashboard');

    const dashboardPayload = JSON.parse(dashboardResponse.body) as { html: string };

    expect(indexResponse.statusCode).toBe(200);
    expect(dashboardResponse.statusCode).toBe(200);
    expect(dashboardPayload.html).toContain('AgentClinic Dashboard');
  });

  it('supports booking and records API interactions', async () => {
    const server = createUiServer();
    const port = await listen(server);

    const createBooking = await httpRequest(port, 'POST', '/api/booking', {
      agentId: 1,
      staffId: 1,
      startsAt: '2026-06-01T10:00:00Z',
      notes: 'From test',
    });
    const updateBooking = await httpRequest(port, 'PATCH', '/api/booking/1', {
      notes: 'Updated from test',
    });
    const updateBookingAllFields = await httpRequest(port, 'PATCH', '/api/booking/1', {
      agentId: 2,
      staffId: 3,
      startsAt: '2026-06-02T12:00:00Z',
      notes: 'Updated full booking payload',
    });
    const updateBookingWithoutNotes = await httpRequest(port, 'PATCH', '/api/booking/1', {
      startsAt: '2026-06-03T12:00:00Z',
    });
    const createAgent = await httpRequest(port, 'POST', '/api/agents', {
      name: 'Agent Zephyr',
      status: 'stable',
    });
    const updateStaff = await httpRequest(port, 'PATCH', '/api/staff/1', {
      role: 'lead-therapist',
    });
    const updateStaffNameOnly = await httpRequest(port, 'PATCH', '/api/staff/1', {
      name: 'Dr. Vale Prime',
    });
    const deleteAppointment = await httpRequest(port, 'DELETE', '/api/appointments/1');

    expect(JSON.parse(createBooking.body)).toEqual(expect.objectContaining({ message: expect.stringContaining('From test') }));
    expect(JSON.parse(updateBooking.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('Updated from test') }),
    );
    expect(JSON.parse(updateBookingAllFields.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('Updated full booking payload') }),
    );
    expect(JSON.parse(updateBookingWithoutNotes.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('Updated full booking payload') }),
    );
    expect(JSON.parse(createAgent.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('Agent Zephyr') }),
    );
    expect(JSON.parse(updateStaff.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('lead-therapist') }),
    );
    expect(JSON.parse(updateStaffNameOnly.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('lead-therapist') }),
    );
    expect(JSON.parse(deleteAppointment.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('deleted') }),
    );
  });

  it('returns 404 for unknown paths', async () => {
    const server = createUiServer();
    const port = await listen(server);

    const response = await httpRequest(port, 'GET', '/unknown');

    expect(response.statusCode).toBe(404);
    expect(JSON.parse(response.body)).toEqual({ error: 'Not found' });
  });

  it('returns 400 for malformed JSON payloads', async () => {
    const server = createUiServer();
    const port = await listen(server);

    const response = await httpRequest(port, 'POST', '/api/booking', '{"bad-json"');

    expect(response.statusCode).toBe(400);
    expect(JSON.parse(response.body)).toEqual({ error: 'Invalid request payload' });
  });

  it('handles empty JSON body payloads through the parser', async () => {
    const server = createUiServer();
    const port = await listen(server);

    const response = await httpRequest(port, 'POST', '/api/agents');

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toEqual(
      expect.objectContaining({ message: expect.stringContaining('undefined') }),
    );
  });

  it('renders static UI markup helper', () => {
    const html = renderUiPage();

    expect(html).toContain('refresh-dashboard');
    expect(html).toContain('create-booking');
    expect(html).toContain('delete-appointment');
  });

  it('starts the server through the startup helper', async () => {
    const onStarted = vi.fn();
    const server = startUiServer(0, onStarted);
    activeServers.push(server);

    await new Promise<void>((resolve) => {
      if (server.listening) {
        resolve();
        return;
      }

      server.once('listening', () => resolve());
    });

    expect(onStarted).toHaveBeenCalledWith(expect.stringContaining('AgentClinic UI running on http://localhost:0'));
  });
});
