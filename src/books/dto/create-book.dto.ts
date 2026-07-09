import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  Length,
  Matches,
  Min,
  Max,
} from 'class-validator';

export class CreateBookDto {
  @IsString({ message: 'Kitob nomi matn bo\'lishi kerak' })
  @IsNotEmpty({ message: 'Kitob nomi bo\'sh bo\'lmasin' })
  @Length(2, 100, { message: 'Nom 2 dan 100 ta belgigacha bo\'lsin' })
  @Matches(/^(?!\d+$).+/, { message: 'Nom faqat raqamlardan iborat bo\'lmasin' })
  title!: string;

  @IsInt({ message: 'Sahifalar soni butun son bo\'lishi kerak' })
  @IsPositive({ message: 'Sahifalar soni musbat bo\'lishi kerak' })
  @Min(1, { message: 'Kamida 1 ta sahifa bo\'lsin' })
  @Max(10000, { message: 'Sahifalar soni 10000 dan oshmasin' })
  pages!: number;
}
