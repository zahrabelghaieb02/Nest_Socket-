import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class MessagesService {
    constructor(
        @InjectRepository(Message)
        private messageRepo: MongoRepository<Message>,
    ) { }

    async create(content: string, status: string) {
        const msg = this.messageRepo.create({
            content,
            status,
            date: new Date(),
        });
        return this.messageRepo.save(msg);
    }

    findAll() {
        return this.messageRepo.find();
    }
}
