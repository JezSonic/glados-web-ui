import { BackendType, SelfHostedConfig } from "@/types/chat";

export const getApiEndpoint = (
  activeTab: 'voice' | 'chat',
  backendType: BackendType,
  selfHostedConfig: SelfHostedConfig
): string | undefined => {
  if (backendType === 'hosted') {
    return activeTab === 'voice'
      ? (process.env.NEXT_PUBLIC_USE_WEBSOCKET === 'true' ? process.env.NEXT_PUBLIC_GLADOS_WS_ENDPOINT : process.env.NEXT_PUBLIC_GLADOS_ENDPOINT)
      : (process.env.NEXT_PUBLIC_USE_WEBSOCKET === 'true' ? process.env.NEXT_PUBLIC_GLADOS_CONV_WS_ENDPOINT : process.env.NEXT_PUBLIC_GLADOS_CONV_ENDPOINT);
  } else {
    const isWs = selfHostedConfig.useWebSocket || process.env.NEXT_PUBLIC_USE_WEBSOCKET === 'true';
    const baseUrl = `${selfHostedConfig.protocol}://${selfHostedConfig.host}:${selfHostedConfig.port}`;
    
    if (isWs) {
      let wsProtocol = selfHostedConfig.protocol;
      if (wsProtocol === 'http') wsProtocol = 'ws';
      else if (wsProtocol === 'https') wsProtocol = 'wss';
      // If it's already ws or wss, use it as is. 
      // Ensure we don't have something like http:// when it should be ws://
      const wsBaseUrl = `${wsProtocol}://${selfHostedConfig.host}:${selfHostedConfig.port}`;
      return activeTab === 'voice'
        ? `${wsBaseUrl}/v1/audio/speech/ws`
        : `${wsBaseUrl}/v1/core/answer/ws`;
    }

    return activeTab === 'voice'
      ? `${baseUrl}/v1/audio/speech`
      : `${baseUrl}/v1/core/answer`;
  }
};

export const isWebSocketEndpoint = (endpoint?: string): boolean => {
  return !!endpoint && (endpoint.startsWith('ws://') || endpoint.startsWith('wss://'));
};

export const decodeLlmAnswer = (encoded: string | null): string => {
  if (!encoded) return "";
  try {
    return decodeURIComponent(encoded);
  } catch (e) {
    console.warn("Could not decode X-LLM-Answer header", e);
    return encoded;
  }
};
