import { BackendType, SelfHostedConfig } from "@/types/chat";

export const getApiEndpoint = (
  activeTab: 'voice' | 'chat',
  backendType: BackendType,
  selfHostedConfig: SelfHostedConfig
): string | undefined => {
  if (backendType === 'hosted') {
    return activeTab === 'voice'
      ? process.env.NEXT_PUBLIC_GLADOS_ENDPOINT
      : process.env.NEXT_PUBLIC_GLADOS_CONV_ENDPOINT;
  } else {
    const baseUrl = `${selfHostedConfig.protocol}://${selfHostedConfig.host}:${selfHostedConfig.port}`;
    return activeTab === 'voice'
      ? `${baseUrl}/v1/audio/speech`
      : `${baseUrl}/v1/core/answer`;
  }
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
