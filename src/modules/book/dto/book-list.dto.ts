import { ApiProperty } from '@nestjs/swagger';

export class BookListDto {
    @ApiProperty({
        example: '550e8400-e29b-41d4-a716-446655440000',
        format: 'uuid'
    })
    id!: string;

    @ApiProperty({ example: 'Clean Code' })
    title!: string;

    @ApiProperty({ example: 30 })
    price!: number;

    @ApiProperty({
        example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
        format: 'uuid'
    })
    authorId!: string;

    @ApiProperty({
        example: 'a3bb189e-8bf9-3888-9912-ace4e6543002',
        format: 'uuid'
    })
    categoryId!: string;

    @ApiProperty({ example: 'A handbook of agile software craftsmanship.' })
    description!: string | null;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    createdAt!: Date;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    updatedAt!: Date;

    @ApiProperty({
        example: {
            id: 'a3bb189e-8bf9-3888-9912-ace4e6543002',
            title: 'Programming'
        }
    })
    category!: {
        id: string;
        title: string;
    };

    @ApiProperty({
        example: {
            id: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
            fullName: 'Robert C. Martin'
        }
    })
    author!: {
        id: string;
        fullName: string;
    };

    @ApiProperty({
        example: [
            {
                id: '9b2c1c7e-3c4f-4a9d-9f1a-2b3c4d5e6f70',
                url: 'https://example.com/image.jpg'
            }
        ]
    })
    images!: {
        id: string;
        url: string;
    }[];
}
