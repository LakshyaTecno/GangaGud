import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';

import { User, UserDocument } from '../user/schemas/user.schema';
import { UserOtp, UserOtpDocument } from './schemas/user-otp.schema';
import { UserRole } from '../../common/enums/user-role.enum';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { RequestOtpDto } from './dto/request-otp.dto';
import { NotificationService } from '../notification/notification.service';
import { NotificationChannel, NotificationType } from '../notification/enums/notification-type.enum';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,

    @InjectModel(UserOtp.name)
    private readonly otpModel: Model<UserOtpDocument>,

    private readonly jwtService: JwtService,
    private readonly notificationService: NotificationService, // ✅ inject once
  ) {}

  // -------------------------
  // 1. REQUEST OTP
  // -------------------------
  async requestOtp(dto: RequestOtpDto) {
    const { email, phone } = dto;

    if (!email && !phone) {
      throw new BadRequestException('Email or phone is required');
    }

    // generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // delete old OTPs
    await this.otpModel.deleteMany({
      $or: [{ email }, { phone }].filter(Boolean),
    });

    await this.otpModel.create({
      email,
      phone,
      otp,
      expiresAt: new Date(),
    });
// ✅ SEND OTP BASED ON INPUT
if (email) {
  await this.notificationService.send({
    type: NotificationType.OTP,
    channel: NotificationChannel.EMAIL,
    to: email,
    data: {
      otp,
      expiresInMinutes: 5,
    },
  });
}

if (phone) {
  await this.notificationService.send({
    type: NotificationType.OTP,
    channel: NotificationChannel.SMS,
    to: phone,
    data: {
      otp,
    },
  });
}

    return { message: 'OTP sent successfully' };
  }

  // -------------------------
  // 2. VERIFY OTP
  // -------------------------
  async verifyOtp(dto: VerifyOtpDto) {
    const { email, phone, otp } = dto;

    const otpRecord = await this.otpModel.findOne({
      otp,
      $or: [{ email }, { phone }].filter(Boolean),
    });

    if (!otpRecord) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    // find or create user
    let user = await this.userModel.findOne({
      $or: [{ email }, { phone }].filter(Boolean),
    });

    if (!user) {
      user = await this.userModel.create({
        email,
        phone,
        role: UserRole.USER,
        isVerified: true,
      });
    }

    // generate JWT
    const token = this.jwtService.sign({
      sub: user._id,
      role: user.role,
    });

    // cleanup OTP
    await this.otpModel.deleteOne({ _id: otpRecord._id });

    return {
      token,
      user,
    };
  }
}
