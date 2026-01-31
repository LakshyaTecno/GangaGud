import { Inject, Injectable } from '@nestjs/common';
import { EmailProvider } from './interfaces/email-provider.interface';
import { SmsProvider } from './interfaces/sms-provider.interface';
import { EMAIL_PROVIDERS, SMS_PROVIDERS } from './constants/provider.tokens';
import { SendNotificationDto } from './dto/send-notification.dto';
import { NotificationChannel, NotificationMessage, NotificationType } from './enums/notification-type.enum';
import { otpSmsTemplate } from './templates/otp.sms';
import {
  otpEmailTemplate,
  OtpEmailTemplateData,
} from './templates/otp.email';

@Injectable()
export class NotificationService {
  constructor(
    @Inject(EMAIL_PROVIDERS)
    private readonly emailProviders: EmailProvider[],

    @Inject(SMS_PROVIDERS)
    private readonly smsProviders: SmsProvider[],
  ) {}

  // ✅ PUBLIC ENTRY POINT
async send(dto: SendNotificationDto) {
  const message = this.buildMessage(dto);

  if (dto.channel === NotificationChannel.EMAIL) {
    if (!message.subject) {
      throw new Error('Email subject is required');
    }

    await this.sendEmail(dto.to, message.subject, message.body);
    return;
  }

  if (dto.channel === NotificationChannel.SMS) {
    await this.sendSms(dto.to, message.body);
    return;
  }

  throw new Error('Unsupported notification channel');
}


  // ------------------------
  // INTERNAL HELPERS
  // ------------------------

  private async sendEmail(
    to: string,
    subject: string,
    body: string,
  ) {
    for (const provider of this.emailProviders) {
      try {
        await provider.sendEmail(to, subject, body);
        return; // ✅ success → stop
      } catch {
        // ❌ try next provider
      }
    }
    throw new Error('All email providers failed');
  }

  private async sendSms(to: string, body: string) {
    for (const provider of this.smsProviders) {
      try {
        await provider.sendSms(to, body);
        return;
      } catch {
        // ❌ try next provider
      }
    }
    throw new Error('All SMS providers failed');
  }

 private buildMessage(dto: SendNotificationDto): NotificationMessage {
  switch (dto.type) {
    case NotificationType.OTP: {
      const data = dto.data as { otp: string };

      if (!data?.otp) {
        throw new Error('OTP is required');
      }

      if (dto.channel === NotificationChannel.EMAIL) {
        return otpEmailTemplate(data); // { subject, body }
      }

      return {
        body: otpSmsTemplate(data), // { body }
      };
    }

    default:
      throw new Error('Unsupported notification type');
  }
}

}
