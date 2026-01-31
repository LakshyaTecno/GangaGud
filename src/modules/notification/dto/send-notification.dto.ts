import {
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsString,
} from 'class-validator';
import { NotificationChannel, NotificationType } from '../enums/notification-type.enum';

export class SendNotificationDto {
  @IsEnum(NotificationType)
  type: NotificationType;

  @IsEnum(NotificationChannel)
  channel: NotificationChannel;

  @IsString()
  @IsNotEmpty()
  to: string; // email OR phone

  @IsObject()
  data: Record<string, any>;
}
