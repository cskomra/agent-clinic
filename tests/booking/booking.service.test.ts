import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { AgentsRepository } from '../../src/repositories/agents.repository';
import { StaffRepository } from '../../src/repositories/staff.repository';
import { BookingService } from '../../src/services/booking.service';

describe('BookingService', () => {
  let bookingService: BookingService;
  let agentsRepository: AgentsRepository;
  let staffRepository: StaffRepository;

  beforeEach(async () => {
    const db = await createTestDatabase();
    await initializeSchema(db);

    agentsRepository = new AgentsRepository(db);
    staffRepository = new StaffRepository(db);
    bookingService = new BookingService(db);
  });

  it('creates a booking and returns persisted record', async () => {
    const agent = await agentsRepository.create({ name: 'Agent Nova', status: 'recovering' });
    const staff = await staffRepository.create({ name: 'Dr. Kline', role: 'therapist' });

    const created = await bookingService.createBooking({
      agentId: agent.id,
      staffId: staff.id,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    expect(created.agentId).toBe(agent.id);
    expect(created.staffId).toBe(staff.id);
    expect(created.notes).toBe('Initial intake');
  });

  it('lists existing bookings', async () => {
    const agent = await agentsRepository.create({ name: 'Agent Nova', status: 'recovering' });
    const staff = await staffRepository.create({ name: 'Dr. Kline', role: 'therapist' });

    await bookingService.createBooking({
      agentId: agent.id,
      staffId: staff.id,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    const bookings = await bookingService.listBookings();
    expect(bookings).toHaveLength(1);
  });

  it('updates an existing booking', async () => {
    const agent = await agentsRepository.create({ name: 'Agent Nova', status: 'recovering' });
    const staff = await staffRepository.create({ name: 'Dr. Kline', role: 'therapist' });

    const created = await bookingService.createBooking({
      agentId: agent.id,
      staffId: staff.id,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    const updated = await bookingService.updateBooking(created.id, {
      notes: 'Follow-up intake',
    });

    expect(updated.notes).toBe('Follow-up intake');
  });

  it('rejects invalid booking input', async () => {
    await expect(
      bookingService.createBooking({
        agentId: 0,
        staffId: 0,
        startsAt: '',
        notes: '',
      }),
    ).rejects.toThrow();
  });
});
