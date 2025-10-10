import { WebhookPayload, WebhookResponse } from '../types';

const WEBHOOK_BASE = 'https://n8n-gczfssttvtzs.nasgor.sumopod.my.id';
const WEBHOOK_PROD = `${WEBHOOK_BASE}/webhook/cantik-ai-chat`;
const WEBHOOK_TEST = `${WEBHOOK_BASE}/webhook-test/cantik-ai-chat`;

export const sendToN8n = async (
  payload: WebhookPayload
): Promise<WebhookResponse> => {
  const url = payload.useTestUrl ? WEBHOOK_TEST : WEBHOOK_PROD;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Webhook request failed: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('N8N webhook error:', error);
    throw error;
  }
};

export const generateSessionId = (): string => {
  return crypto.randomUUID();
};
