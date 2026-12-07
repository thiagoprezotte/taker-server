import { BadGatewayException, BadRequestException, Injectable } from "@nestjs/common";

const PLUGGY_API_URL = "https://api.pluggy.ai";

export interface ConnectToken {
  accessToken: string;
}

export interface PluggyInvestment {
  externalId: string;
  name: string;
  balance: number;
  date: string;
}

interface InvestmentsPage {
  results: { id: string; name: string; balance: number; date: string }[];
}

@Injectable()
export class PluggyClient {
  private async request<T>(path: string, init: RequestInit): Promise<T> {
    const response = await fetch(`${PLUGGY_API_URL}${path}`, init);

    if (response.status === 401) throw new BadRequestException("Pluggy rejected this Client ID and Client Secret");
    if (!response.ok) {
      const { message } = (await response.json()) as { message: string };
      throw new BadGatewayException(`Pluggy: ${message}`);
    }

    return (await response.json()) as T;
  }

  async authenticate({ clientId, clientSecret }: { clientId: string; clientSecret: string }): Promise<string> {
    const { apiKey } = await this.request<{ apiKey: string }>("/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId, clientSecret }),
    });

    return apiKey;
  }

  createConnectToken({ apiKey }: { apiKey: string }): Promise<ConnectToken> {
    return this.request<ConnectToken>("/connect_token", {
      method: "POST",
      headers: { "X-API-KEY": apiKey },
    });
  }

  async searchInvestments({ apiKey, itemId }: { apiKey: string; itemId: string }): Promise<PluggyInvestment[]> {
    const { results } = await this.request<InvestmentsPage>(`/investments?${new URLSearchParams({ itemId })}`, {
      headers: { "X-API-KEY": apiKey },
    });

    return results.map(({ id, name, balance, date }) => ({
      externalId: id,
      name,
      balance,
      date: date.slice(0, 10),
    }));
  }
}
