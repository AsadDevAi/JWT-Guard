import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsInt,
  IsPositive,
  Length,
  Min,
  Max,
  Matches,
} from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Ism matn bo\'lishi kerak' })
  @IsNotEmpty({ message: 'Ism bo\'sh bo\'lmasin' })
  @Length(2, 50, { message: 'Ism 2 dan 50 ta belgigacha bo\'lsin' })
  name!: string;

  @IsInt({ message: 'Yosh butun son bo\'lishi kerak' })
  @IsPositive({ message: 'Yosh musbat bo\'lishi kerak' })
  @Min(1, { message: 'Yosh 1 dan katta bo\'lsin' })
  @Max(120, { message: 'Yosh 120 dan oshmasin' })
  age!: number;

  @IsEmail({}, { message: 'Email noto\'g\'ri formatda' })
  @IsNotEmpty({ message: 'Email bo\'sh bo\'lmasin' })
  email!: string;

  @IsString({ message: 'Parol matn bo\'lishi kerak' })
  @Length(6, 50, { message: 'Parol 6 dan 50 ta belgigacha bo\'lsin' })
  @Matches(/(?=.*[a-zA-Z])(?=.*\d)/, {
    message: 'Parolda kamida bitta harf va bitta raqam bo\'lsin',
  })
  password!: string;
}
