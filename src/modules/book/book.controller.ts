import { Controller, Get, Param } from '@nestjs/common';
import { BookService } from './book.service';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { BookListDto } from './dto/book-list.dto';
import { BookDetailDto } from './dto/book-by-id.dto';

@ApiTags('Books')
@Controller('books')
export class BookController {
    constructor(private readonly booksService: BookService) {}

    @Get()
    @ApiResponse({ status: 200, type: [BookListDto] })
    getAll() {
        return this.booksService.getAll();
    }

    @Get(':id')
    @ApiResponse({ status: 200, type: BookDetailDto })
    getById(@Param('id') id: string) {
        return this.booksService.getById({ id });
    }
}
