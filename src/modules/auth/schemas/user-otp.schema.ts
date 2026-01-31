import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserOtpDocument = UserOtp & Document;

@Schema({ timestamps: true })
export class UserOtp {
  @Prop()
  email?: string;

  @Prop()
  phone?: string;

  @Prop({ required: true })
  otp: string;

  @Prop({ default: 0 })
  attempts: number;

  @Prop({ expires: 300 }) // auto delete after 5 min
  expiresAt: Date;
}



export const UserOtpSchema = SchemaFactory.createForClass(UserOtp);
