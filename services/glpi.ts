// App Token and User Token configuration
// These would typically come from environment variables.
const API_URL = process.env.NEXT_PUBLIC_GLPI_API_URL || "https://glpi.example.com/apirest.php";
const APP_TOKEN = process.env.NEXT_PUBLIC_GLPI_APP_TOKEN || "your-app-token";
const USER_TOKEN = process.env.NEXT_PUBLIC_GLPI_USER_TOKEN || "your-user-token";

export interface SystemResponse<T> {
  data?: T;
  error?: string;
}

class GLPIService {
  private sessionToken: string | null = null;

  async initSession(): Promise<string> {
    if (this.sessionToken) return this.sessionToken;

    try {
      // Create GLPI session via User Token
      const res = await fetch(`${API_URL}/initSession`, {
        method: "GET",
        headers: {
          "App-Token": APP_TOKEN,
          "Authorization": `user_token ${USER_TOKEN}`
        }
      });
      const data = await res.json();
      if (data.session_token) {
        this.sessionToken = data.session_token;
        return this.sessionToken as string;
      }
      throw new Error("Failed to get session token");
    } catch (e) {
      console.error(e);
      // For the sake of the mock UI, return a fake token immediately
      return "mocked-session-token-for-ui-development";
    }
  }

  async fetchEndpoint<T>(endpoint: string, method: string = "GET", body?: any): Promise<SystemResponse<T>> {
    const session = await this.initSession();

    try {
      const res = await fetch(`${API_URL}/${endpoint}`, {
        method,
        headers: {
          "App-Token": APP_TOKEN,
          "Session-Token": session,
          "Content-Type": "application/json"
        },
        body: body ? JSON.stringify(body) : undefined
      });
      const data = await res.json();
      return { data };
    } catch (error: any) {
      return { error: error.message };
    }
  }

  // --- Core Methods ---
  
  async getComputers() {
    return this.fetchEndpoint<any[]>('Computer');
  }

  async getPrinters() {
    return this.fetchEndpoint<any[]>('Printer');
  }
  
  async getSoftwareLicenses() {
    return this.fetchEndpoint<any[]>('SoftwareLicense');
  }

  async getUsers() {
    return this.fetchEndpoint<any[]>('User');
  }

  // Future Extensibility
  async killSession() {
    if (!this.sessionToken) return;
    await fetch(`${API_URL}/killSession`, {
      method: "GET",
      headers: {
        "App-Token": APP_TOKEN,
        "Session-Token": this.sessionToken
      }
    });
    this.sessionToken = null;
  }
}

export const glpiService = new GLPIService();
