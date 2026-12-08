import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, UseGuards } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { CreateUserDto } from "./dto/create_users.dto.js";
import { AuthGuard } from "./auth.guard.js";

@Controller()
export class UsersController {
    constructor(private readonly userService: UsersService) { }

    @UseGuards(AuthGuard)
    @Post('/register')
    create(@Body() dto: CreateUserDto) {
        return this.userService.create(dto)
    }

    @UseGuards(AuthGuard)
    @Get("/users")
    findAll() {
        return this.userService.findAll()
    }

    @UseGuards(AuthGuard)
    @Delete('/users/:id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.userService.remove(id)
    }

    @Post('/login')
    @HttpCode(200)
    login(@Body() dto: CreateUserDto) {
        return this.userService.validarUser(dto)
    }
}