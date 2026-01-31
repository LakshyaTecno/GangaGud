export interface OtpEmailTemplateData {
  otp: string;
  expiresInMinutes?: number;
}

export const otpEmailTemplate = (
  data: OtpEmailTemplateData,
): { subject: string; body: string } => {
  const expires = data.expiresInMinutes ?? 5;

  return {
    subject: 'OTP Verification',
    body: `
Hello,

Your One-Time Password (OTP) is:

🔐 ${data.otp}

This OTP is valid for ${expires} minutes.
Please do not share this OTP with anyone for security reasons.

If you did not request this OTP, please ignore this email.

Thanks,
Team Ganga Gud
`,
  };
};
