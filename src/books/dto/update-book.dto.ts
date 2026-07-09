import {
  IsString,
  IsInt,
  IsPositive,
  IsOptional,
  Length,
  Min,
  Max,
} from 'class-validator';

export class UpdateBookDto {
  @IsOptional()
  @IsString({ message: 'Kitob nomi matn bo\'lishi kerak' })
  @Length(2, 100, { message: 'Nom 2 dan 100 ta belgigacha bo\'lsin' })
  title?: string;

  @IsOptional()
  @IsInt({ message: 'Sahifalar soni butun son bo\'lishi kerak' })
  @IsPositive({ message: 'Sahifalar soni musbat bo\'lishi kerak' })
  @Min(1, { message: 'Kamida 1 ta sahifa bo\'lsin' })
  @Max(10000, { message: 'Sahifalar soni 10000 dan oshmasin' })
  pages?: number;

}
