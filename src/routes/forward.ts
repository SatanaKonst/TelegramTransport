import { FastifyInstance } from 'fastify';
import { sendMessage } from '../services/telegram.js';

type SendMessageBody = {
  chat_id: string | number;
  text: string;
  parse_mode?: 'MarkdownV2' | 'HTML' | 'Markdown';
  [key: string]: unknown;
};

export async function registerForwardRoutes(app: FastifyInstance) {
  app.post<{
    Params: { token: string };
    Body: SendMessageBody;
  }>(
    '/bot:token/sendMessage',
    {
      schema: {
        params: {
          type: 'object',
          required: ['token'],
          properties: {
            token: { type: 'string', minLength: 10 }
          },
          additionalProperties: false
        },
        body: {
          type: 'object',
          required: ['chat_id', 'text'],
          properties: {
            chat_id: { type: ['string', 'integer'] },
            text: { type: 'string', minLength: 1, maxLength: 4096 },
            parse_mode: {
              type: 'string',
              enum: ['MarkdownV2', 'HTML', 'Markdown']
            },
            disable_web_page_preview: { type: 'boolean' },
            disable_notification: { type: 'boolean' },
            protect_content: { type: 'boolean' },
            reply_to_message_id: { type: 'integer' },
            allow_sending_without_reply: { type: 'boolean' },
            reply_markup: { type: 'object' }
          },
          additionalProperties: true
        }
      }
    },
    async (request, reply) => {
      const { token } = request.params;
      const response = await sendMessage({
        token,
        payload: request.body
      });

      reply.code(200).send({
        ok: true,
        telegram: response
      });
    }
  );
}
