import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { Recipient } from '../recipients/recipient.entity';

@Entity()
export class Cards {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'enum',
        enum: ['Visa', 'MasterCard', 'UzCard', 'Humo'],
    })
    card_type: string;

    @Column({ length: 20 })
    @Index({ unique: true })
    card_number: string;
    @Column({ length: 5, nullable: true })
    expiry_date: string;

    @ManyToOne(() => Recipient, (recipient) => recipient.cards, { onDelete: 'CASCADE' })
    recipient: Recipient;
}
