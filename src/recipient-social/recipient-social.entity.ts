import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Recipient } from '../recipients/recipient.entity';
import { SocialMedia } from 'src/social-media/social-media.entity';

@Entity()
export class RecipientSocial {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Recipient, (recipient) => recipient.socials, { onDelete: 'CASCADE' })
    recipient: Recipient;

    @ManyToOne(() => SocialMedia, (social) => social.recipientSocials, { onDelete: 'CASCADE' })
    social: SocialMedia;

    @Column({ nullable: true })
    social_url: string;
}
