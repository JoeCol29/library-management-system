import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Library API Critical Flows (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    await app.close();
  });

  it('blocks unauthenticated POST /bookings with 401', () => {
    return request(app.getHttpServer())
      .post('/bookings')
      .send({ spaceId: 1, date: '2026-12-25', startTime: '09:00', endTime: '10:00' })
      .expect(401);
  });

  it('blocks MEMBER users from admin GET /borrow-requests with 403 and detects 409 booking conflicts', async () => {
    const email = `e2e_${Date.now()}@test.com`;
    const regRes = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ name: 'E2E User', email, password: 'Password123!' })
      .expect(201);

    const token = regRes.body.access_token || regRes.body.token;

    await request(app.getHttpServer())
      .get('/borrow-requests')
      .set('Authorization', `Bearer ${token}`)
      .expect(403);

    const space = await prisma.space.findFirst();
    const payload = {
      spaceId: space!.id,
      date: '2026-12-30',
      startTime: '10:00',
      endTime: '11:00',
    };

    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send(payload)
      .expect(201);

    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send(payload)
      .expect(409);
  });
});
