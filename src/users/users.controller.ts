import {
    BadRequestException,
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    NotFoundException,
    Param,
    ParseIntPipe,
    Post,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create_users.dto.js';
import { AuthGuard } from './auth.guard.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { extname } from 'path';

@Controller()
export class UsersController {
    constructor(private readonly userService: UsersService) { }

    @UseGuards(AuthGuard)
    @Post('/register')
    create(@Body() dto: CreateUserDto) {
        return this.userService.create(dto);
    }

    @UseGuards(AuthGuard)
    @Get('/users')
    findAll() {
        return this.userService.findAll();
    }

    @UseGuards(AuthGuard)
    @Delete('/users/:id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.userService.remove(id);
    }

    @UseGuards(AuthGuard)
    @Get('/user/:name')
    async findByName(@Param('name') name: string) {
        const user = await this.userService.findByName(name);
        if (!user) throw new NotFoundException('Usuário não encontrado');
        return user;
    }

    @UseGuards(AuthGuard)
    @Post('/user/:name/avatar')
    @UseInterceptors(
        FileInterceptor('avatar', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    cb(null, randomUUID() + extname(file.originalname));
                },
            }),
            limits: { fileSize: 2 * 1024 * 1024 },
            fileFilter: (req, file, cb) => {
                if (!file.mimetype.startsWith('image/')) {
                    return cb(new BadRequestException('Só imagens são permitidas'), false);
                }
                cb(null, true);
            },
        }),
    )
    async uploadAvatar(
        @Param('name') name: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        if (!file) throw new BadRequestException('Nenhum arquivo enviado');
        await this.userService.updateAvatar(name, file.filename);
        return { filename: file.filename };
    }

    @Post('/login')
    @HttpCode(200)
    login(@Body() dto: CreateUserDto) {
        return this.userService.validarUser(dto);
    }
}
