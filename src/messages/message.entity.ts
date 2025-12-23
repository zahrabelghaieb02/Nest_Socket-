import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Message {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    content: string;

    @Column()
    status: string;

    @Column()
    date: Date;
}
