import { IsEmail, IsOptional, IsString } from 'class-validator';

export class RequestOtpDto {
  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;
}
