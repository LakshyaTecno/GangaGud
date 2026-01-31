import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

async create(data: CreateUserDto) {
  const { email, phone } = data;

  // check email
  if (email) {
    const emailExists = await this.userModel.exists({ email });
    if (emailExists) {
      throw new ConflictException('Email already exists');
    }
  }

  // check phone
  if (phone) {
    const phoneExists = await this.userModel.exists({ phone });
    if (phoneExists) {
      throw new ConflictException('Phone number already exists');
    }
  }

  return this.userModel.create(data);
}


findAll() {
    return this.userModel.find();
  }
}
