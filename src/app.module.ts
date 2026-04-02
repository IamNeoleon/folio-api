import { Module } from '@nestjs/common';
import { LoggerModule } from './common/logger/logger.module';
import { BookModule } from './modules/book/book.module';
import { PrismaModule } from './modules/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { CategoryModule } from './modules/category/category.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true
        }),
        LoggerModule,
        BookModule,
        PrismaModule,
        CategoryModule
    ]
})
export class AppModule {}
