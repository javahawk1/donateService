import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cards } from '../cards/cards.entity';
import { RecipientSocial } from '../recipient-social/recipient-social.entity';

@Entity()
export class Recipient {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    name: string;

    @Column({ length: 150, nullable: true })
    full_name: string;

    @Column({ length: 150, unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ nullable: true })
    token: string;

    @Column({ nullable: true })
    address: string;

    @OneToMany(() => Cards, (card) => card.recipient)
    cards: Cards[];

    @OneToMany(() => RecipientSocial, (rs) => rs.recipient)
    socials: RecipientSocial[];
}
