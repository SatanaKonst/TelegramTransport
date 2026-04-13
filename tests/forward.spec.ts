import { jest } from '@jest/globals';
import nock from 'nock';
import request from 'supertest';
import type { SendMessageInput } from '../src/services/telegram.js';

const sendMessage: jest.MockedFunction<
  (input: SendMessageInput) => Promise<any>
> = jest.fn();
await jest.unstable_mockModule('../src/services/telegram.js', () => ({
  sendMessage
}));

const { buildServer } = await import('../src/server.js');

describe('POST /forward', () => {
  const token = '123456789:ABCdefGHIjklMNOpqrSTUvwxYZ';
  const chatId = 123456;
  const text = 'hello world';

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('forwards text to Telegram and returns response', async () => {
    sendMessage.mockResolvedValue({
      ok: true,
      result: { message_id: 1 }
    } as any);

    const app = buildServer();
    await app.ready();

    const res = await request(app.server)
      .post(`/bot${token}/sendMessage`)
      .send({ chat_id: chatId, text })
      .expect(200);

    expect(res.body.ok).toBe(true);
    expect(res.body.telegram.result.message_id).toBe(1);
    expect(sendMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        token,
        payload: expect.objectContaining({
          chat_id: chatId,
          text
        })
      })
    );
    await app.close();
  });

  it('validates required fields', async () => {
    const app = buildServer();
    await app.ready();
    const res = await request(app.server)
      .post(`/bot${token}/sendMessage`)
      .send({})
      .expect(400);
    expect(res.body.message).toMatch(/chat_id/);
    await app.close();
  });
});
