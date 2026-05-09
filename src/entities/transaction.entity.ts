import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

export enum TransactionType {
  EARNED = 'earned',
  SPENT = 'spent',
  RECEIVED = 'received',
  SENT = 'sent',
  WITHDRAWAL = 'withdrawal',
  DEPOSIT = 'deposit',
  REFERRAL_BONUS = 'referral_bonus',
  PURCHASE = 'purchase',
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column({ type: 'int' })
  amount: number; // Amount in stars

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  amountUZS: number; // Equivalent in UZS if applicable

  @Column({ type: 'enum', enum: TransactionStatus, default: TransactionStatus.PENDING })
  status: TransactionStatus;

  @Column({ type: 'text' })
  description: string;

  @Column({ nullable: true })
  referenceId: string; // Reference to order, gift, etc.

  @Column({ nullable: true })
  recipientUserId: string; // For sent transactions

  @Column({ type: 'json', nullable: true })
  metadata: Record<string, any>; // Additional transaction data

  @CreateDateColumn()
  createdAt: Date;
}