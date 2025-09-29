import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RecipientSocial } from '../recipient-social/recipient-social.entity';

@Entity()
export class SocialMedia {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    social_media: string;

    @Column({ nullable: true })
    iconic_url: string;

    @OneToMany(() => RecipientSocial, (rs) => rs.social)
    recipientSocials: RecipientSocial[];
}
