import { SmsProvider } from "../interfaces/sms-provider.interface";


export class TwilioProvider implements SmsProvider {
  async sendSms(to: string, message: string): Promise<void> {
    // Call Twilio API
    console.log('Twilio SMS sent');
  }
}
