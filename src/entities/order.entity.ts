import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

export enum OrderStatus {
  PENDING = 'pending',
  PAID = 'paid',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum OrderType {
  STARS = 'stars',
  PREMIUM = 'premium',
  GIFT = 'gift',
}

export enum PaymentMethod {
  PAYME = 'payme',
  CLICK = 'click',
  PAYNET = 'paynet',
  ALIF = 'alif',
  TELEGRAM_STARS = 'telegram_stars',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  orderNumber: string;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'enum', enum: OrderType })
  type: OrderType;

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @Column({ type: 'int' })
  quantity: number; // Number of stars or months for premium

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number; // Price per unit in UZS

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number; // Total amount in UZS

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @Column({ nullable: true })
  paymentId: string; // External payment provider ID

  @Column({ type: 'json', nullable: true })
  paymentData: Record<string, any>; // Additional payment data

  @Column({ nullable: true })
  recipientTelegramId: string; // For gifts

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'timestamp', nullable: true })
  processedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}