import { EmailProvider } from '../interfaces/email-provider.interface';
import { ConfigService } from '@nestjs/config';
import * as sgMail from '@sendgrid/mail';

// export class SendGridProvider implements EmailProvider {
//   constructor(private readonly configService: ConfigService) {
//     const apiKey = this.configService.get<string>('SENDGRID_API_KEY');

//         console.log(apiKey,11111);
//     if (!apiKey) {
//       throw new Error('SENDGRID_API_KEY is missing');
//     }

//     sgMail.setApiKey(apiKey);
//   }

//   async sendEmail(
//     to: string,
//     subject: string,
//     body: string,
//   ): Promise<void> {
//     try {
//       await sgMail.send({
//         to,
//         from: this.configService.get<string>('SENDGRID_FROM_EMAIL')!,
//         subject,
//         text: body,
//         html: `<p>${body}</p>`,
//       });
//     } catch (error: any) {
//       // 🔴 MUST throw for fallback
//       throw new Error(
//         `SendGrid failed: ${error?.message || 'Unknown error'}`,
//       );
//     }
//   }
// }

export class SendGridProvider implements EmailProvider {
  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('SENDGRID_API_KEY');

    if (!apiKey) {
      throw new Error('SENDGRID_API_KEY is missing');
    }

    console.log("apiKey",apiKey,111112)

    sgMail.setApiKey(apiKey);
  }

  async sendEmail(to: string, subject: string, body: string) {

    const res= await sgMail.send({
      to:"lakshyanbd0@gmail.com",
      from: this.configService.get<string>('SENDGRID_FROM_EMAIL')!,
      subject,
      text: body,
      html: `<p>${body}</p>`,
    });
    console.log("res",res);
  }

}

