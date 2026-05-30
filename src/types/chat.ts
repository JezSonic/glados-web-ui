export interface Message {
  id?: string;
  role: "user" | "glados";
  text: string;
  audioUrl?: string;
  isFinished?: boolean;
}

export type BackendType = 'hosted' | 'self-hosted';

export interface SelfHostedConfig {
  protocol: string;
  host: string;
  port: string;
  useWebSocket?: boolean;
}
