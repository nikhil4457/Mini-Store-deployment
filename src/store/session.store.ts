// sessionId -> userId
const sessions = new Map<string, string>();

export function saveSession(sessionId: string, userId: string): void {
  sessions.set(sessionId, userId);
}

export function findSessionUserId(sessionId: string): string | undefined {
  return sessions.get(sessionId);
}

export function deleteSession(sessionId: string): void {
  sessions.delete(sessionId);
}
