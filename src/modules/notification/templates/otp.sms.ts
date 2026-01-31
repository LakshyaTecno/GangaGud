export const otpSmsTemplate = (data: { otp: string }) =>
  `Your OTP is ${data.otp}. Do not share it with anyone.`;
