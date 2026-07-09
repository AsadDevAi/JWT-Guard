import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email noto\'g\'ri formatda' })
  @IsNotEmpty({ message: 'Email bo\'sh bo\'lmasin' })
  email!: string;

  @IsString({ message: 'Parol matn bo\'lishi kerak' })
  @IsNotEmpty({ message: 'Parol bo\'sh bo\'lmasin' })
  @Length(6, 50, { message: 'Parol 6 dan 50 ta belgigacha bo\'lsin' })
  password!: string;
}
