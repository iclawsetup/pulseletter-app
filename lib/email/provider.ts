export type EmailSendPayload = {
  to: string[];
  subject: string;
  html: string;
  text?: string;
};

export interface EmailProvider {
  sendNewsletter(payload: EmailSendPayload): Promise<{ id: string }>;
}

class ResendPreparedProvider implements EmailProvider {
  async sendNewsletter(payload: EmailSendPayload) {
    void payload;

    return {
      id: "resend-prepared-noop",
    };
  }
}

export function getEmailProvider(): EmailProvider {
  return new ResendPreparedProvider();
}
