import { ApiProperty } from '@nestjs/swagger';

class CategoryDto {
    @ApiProperty({
        example: 'a3bb189e-8bf9-3888-9912-ace4e6543002',
        format: 'uuid'
    })
    id!: string;

    @ApiProperty({ example: 'Programming' })
    title!: string;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    createdAt!: Date;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    updatedAt!: Date;
}

class AuthorDto {
    @ApiProperty({
        example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
        format: 'uuid'
    })
    id!: string;

    @ApiProperty({ example: 'Robert C. Martin' })
    fullName!: string;

    @ApiProperty({
        example: 'Famous software engineer and author.',
        nullable: true
    })
    bio!: string | null;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    createdAt!: Date;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    updatedAt!: Date;
}

class ReviewDto {
    @ApiProperty({
        example: '9b2c1c7e-3c4f-4a9d-9f1a-2b3c4d5e6f70',
        format: 'uuid'
    })
    id!: string;

    @ApiProperty({
        example: '550e8400-e29b-41d4-a716-446655440000',
        format: 'uuid'
    })
    bookId!: string;

    @ApiProperty({ example: 'Great book for developers.' })
    text!: string;

    @ApiProperty({ example: 5 })
    rating!: number;

    @ApiProperty({
        example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        format: 'uuid'
    })
    userId!: string;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    createdAt!: Date;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    updatedAt!: Date;
}

class ImageDto {
    @ApiProperty({
        example: 'c56a4180-65aa-42ec-a945-5fd21dec0538',
        format: 'uuid'
    })
    id!: string;

    @ApiProperty({ example: 'https://example.com/image.jpg' })
    url!: string;

    @ApiProperty({ example: true })
    isMain!: boolean;

    @ApiProperty({
        example: '550e8400-e29b-41d4-a716-446655440000',
        format: 'uuid'
    })
    bookId!: string;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    createdAt!: Date;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    updatedAt!: Date;
}

export class BookDetailDto {
    @ApiProperty({
        example: '550e8400-e29b-41d4-a716-446655440000',
        format: 'uuid'
    })
    id!: string;

    @ApiProperty({ example: 'Clean Code' })
    title!: string;

    @ApiProperty({ example: 29.99 })
    price!: number;

    @ApiProperty({
        example: 'A handbook of agile software craftsmanship.',
        nullable: true
    })
    description!: string | null;

    @ApiProperty({
        example: 'a3bb189e-8bf9-3888-9912-ace4e6543002',
        format: 'uuid'
    })
    categoryId!: string;

    @ApiProperty({
        example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
        format: 'uuid'
    })
    authorId!: string;

    @ApiProperty({ type: CategoryDto })
    category!: CategoryDto;

    @ApiProperty({ type: AuthorDto })
    author!: AuthorDto;

    @ApiProperty({ type: [ReviewDto] })
    reviews!: ReviewDto[];

    @ApiProperty({ type: [ImageDto] })
    images!: ImageDto[];

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    createdAt!: Date;

    @ApiProperty({ example: '2026-04-02T12:00:00.000Z' })
    updatedAt!: Date;
}
