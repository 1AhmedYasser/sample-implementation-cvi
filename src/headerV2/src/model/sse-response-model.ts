export interface SseResponse {
    data: Record<string, unknown> | null;
    error: string | null;
}
