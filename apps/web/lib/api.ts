// API client utility
// Reference: .ai/CODING_STANDARDS.md (API Calls section)

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api/v1';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('fm_token');
}

async function request<T>(method: string, path: string, body?: any): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: { code: 'NETWORK_ERROR', message: 'Request failed.' } }));
    throw error;
  }

  return res.json();
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: any) => request<T>('POST', path, body),
  put: <T>(path: string, body?: any) => request<T>('PUT', path, body),
  patch: <T>(path: string, body?: any) => request<T>('PATCH', path, body),
  del: <T>(path: string) => request<T>('DELETE', path),
};

// SSE streaming for AI chat
// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004
export function streamChat(
  body: any,
  onToken: (token: string) => void,
  onDone: (data: { model: string; usage: { inputTokens: number; outputTokens: number }; stopReason: string }) => void,
  onError: (error: { code: string; message: string }) => void,
): AbortController {
  const controller = new AbortController();
  const token = getToken();

  fetch(`${BASE_URL}/ai/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
    signal: controller.signal,
  }).then(async (res) => {
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: { code: 'STREAM_ERROR', message: 'Stream failed.' } }));
      onError(err.error);
      return;
    }

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();
    if (!reader) return;

    let buffer = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const data = line.slice(6);
        if (data === '[DONE]') continue;

        try {
          const parsed = JSON.parse(data);
          if (parsed.content) onToken(parsed.content);
          if (parsed.done) onDone(parsed);
          if (parsed.error) onError(parsed.error);
          if (parsed.documentDetected) {
            // TODO: Trigger document panel open
          }
        } catch {}
      }
    }
  }).catch((err) => {
    if (err.name !== 'AbortError') {
      onError({ code: 'NETWORK_ERROR', message: 'Connection failed. Check your internet.' });
    }
  });

  return controller;
}
