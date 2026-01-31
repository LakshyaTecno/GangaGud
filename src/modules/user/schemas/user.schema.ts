import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Address, AddressSchema } from './address.schema';
import { UserRole } from 'src/common/enums/user-role.enum';



export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ unique: true })
  email?: string;

  @Prop()
  phone?: string;

  @Prop({ default: false })
  isVerified: boolean;

@Prop({
  type: String,
  enum: UserRole,
  default: UserRole.USER,
})
role: UserRole;

@Prop({ type: [AddressSchema], default: [] })
 addresses: Address[]; 
}

export const UserSchema = SchemaFactory.createForClass(User);
