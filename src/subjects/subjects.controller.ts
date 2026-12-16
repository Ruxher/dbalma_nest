import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Request, UseGuards } from "@nestjs/common";
import { SubjectService } from "./subjects.service.js";
import { CreateSubjectDto } from "./dto/create_subjects.dto.js";
import { AuthGuard } from "../users/auth.guard.js";
import type { Request as ExpressRequest} from "express";

export interface RequestInterface extends ExpressRequest {
    user: { sub: number, name: string }
}

@Controller('subjects')
export class SubjectsController {
    constructor(private readonly subjectsService: SubjectService) {}

    @UseGuards(AuthGuard)
    @Post("/post") 
    create(@Body() createSubjectDto: CreateSubjectDto, @Request() req: RequestInterface) {
        const userId = req.user.sub
        return this.subjectsService.create(createSubjectDto, userId);
    }

    @UseGuards(AuthGuard)
    @Get()
    findAll() {
        return this.subjectsService.findAll()
    }

    @UseGuards(AuthGuard)
    @Get('/user')
    findUserPosts(@Request() req: RequestInterface) {
        return this.subjectsService.findUserPosts(req.user.sub)
    }

    @UseGuards(AuthGuard)
    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT) 
    remove(@Param('id') id: string) {
        return this.subjectsService.remove(+id)
    }
}