import { request } from 'undici';
import { maskToken } from '../utils/mask.js';

export type SendMessageInput = {
  token: string;
  payload: Record<string, unknown>;
  timeoutMs?: number;
};

export async function sendMessage({
  token,
  payload,
  timeoutMs = 5000
}: SendMessageInput) {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await request(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: {
        'content-type': 'application/json'
      },
      signal: controller.signal
    });

    if (res.statusCode >= 400) {
      const payload = await res.body.text();
      throw new Error(
        `Telegram sendMessage failed (${res.statusCode}): ${maskToken(payload)}`
      );
    }

    return res.body.json();
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Telegram request timed out');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
