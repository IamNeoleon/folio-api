import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookService {
    constructor(private readonly prisma: PrismaService) {}

    getAll() {
        return this.prisma.book.findMany({
            include: {
                images: {
                    where: {
                        isMain: true
                    },
                    select: {
                        id: true,
                        url: true
                    }
                },
                author: {
                    select: {
                        id: true,
                        fullName: true
                    }
                },
                category: {
                    select: {
                        id: true,
                        title: true
                    }
                }
            }
        });
    }

    async getById(args: { id: string }) {
        const { id } = args;

        const book = await this.prisma.book.findUnique({
            where: {
                id
            },
            include: {
                author: true,
                images: true,
                category: true,
                reviews: true
            }
        });

        if (!book) throw new NotFoundException('Book not found');

        return book;
    }
}
