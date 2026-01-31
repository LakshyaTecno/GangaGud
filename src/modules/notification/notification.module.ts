import { Module } from "@nestjs/common";
import { NotificationService } from "./notification.service";
import { EMAIL_PROVIDERS, SMS_PROVIDERS } from "./constants/provider.tokens";
import { ConfigService } from "@nestjs/config";
import { SendGridProvider } from "./providers/sendgrid.provider";
import { SesProvider } from "./providers/ses.provider";
import { TwilioProvider } from "./providers/twilio.provider";
import { Fast2SmsProvider } from "./providers/fast2sms.provider";

@Module({
  providers: [
    NotificationService,

    {
      provide: EMAIL_PROVIDERS,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        new SendGridProvider(config),
       // new SesProvider(config),
      ],
    },

    {
      provide: SMS_PROVIDERS,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        //new TwilioProvider(config),
        //new Fast2SmsProvider(config),
      ],
    },
  ],
  exports: [NotificationService],
})
export class NotificationModule {}
