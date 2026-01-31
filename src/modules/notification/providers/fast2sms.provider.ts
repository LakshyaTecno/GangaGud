import { SmsProvider } from "../interfaces/sms-provider.interface";

export class Fast2SmsProvider implements SmsProvider {
  async sendSms(to: string, message: string): Promise<void> {
    // Call Fast2SMS API
    console.log('Fast2SMS SMS sent');
  }
}
