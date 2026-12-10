import {
  IsString, IsNumber, IsEnum, IsOptional, IsDateString,
  IsBoolean, IsUUID, Min, Max, MaxLength, IsIn,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { TransactionType, PaymentMethod } from '../transaction.entity';

export class CreateTransactionDto {
  @ApiProperty({ example: 450.00 })
  @IsNumber() @Min(0.01)
  @Type(() => Number)
  amount: number;

  @ApiProperty({ example: 'Swiggy' })
  @IsOptional() @IsString() @MaxLength(255)
  merchant?: string;

  @ApiProperty({ example: 'Ordered biryani via Swiggy' })
  @IsOptional() @IsString() @MaxLength(500)
  description?: string;

  @ApiProperty({ enum: TransactionType, example: TransactionType.EXPENSE })
  @IsEnum(TransactionType)
  type: TransactionType;

  @ApiProperty({ example: '2025-03-15' })
  @IsDateString()
  date: string;

  @ApiProperty({ enum: PaymentMethod, required: false })
  @IsOptional() @IsEnum(PaymentMethod)
  paymentMethod?: PaymentMethod;

  @ApiProperty({ description: 'Category UUID', required: false })
  @IsOptional() @IsUUID()
  categoryId?: string;

  @ApiProperty({ required: false })
  @IsOptional() @IsBoolean()
  isRecurring?: boolean;

  @ApiProperty({ description: 'Raw SMS text for SMS-parsed transactions', required: false })
  @IsOptional() @IsString() @MaxLength(1000)
  smsRaw?: string;
}

export class UpdateTransactionDto extends PartialType(CreateTransactionDto) {}

export class TransactionQueryDto {
  @IsOptional() @IsString() @MaxLength(7)
  month?: string;          // YYYY-MM

  @IsOptional() @IsEnum(TransactionType)
  type?: TransactionType;

  @IsOptional() @IsUUID()
  categoryId?: string;

  @IsOptional() @IsString() @MaxLength(100)
  search?: string;

  @IsOptional() @Type(() => Number) @IsNumber() @Min(1) @Max(10000)
  page?: number = 1;

  @IsOptional() @Type(() => Number) @IsNumber() @Min(1) @Max(100)
  limit?: number = 20;

  @IsOptional() @IsString() @IsIn(['date', 'amount', 'merchant', 'createdAt'])
  sortBy?: string = 'date';

  @IsOptional() @IsString() @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}
