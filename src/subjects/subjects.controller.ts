import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, UseGuards } from "@nestjs/common";
import { SubjectService } from "./subjects.service.js";
import { CreateSubjectDto } from "./dto/create_subjects.dto.js";
import { AuthGuard } from "../users/auth.guard.js";

@Controller('subjects')
export class SubjectsController {
    constructor(private readonly subjectsService: SubjectService) {}

    @UseGuards(AuthGuard)
    @Post("/post") 
    create(@Body() createSubjectDto: CreateSubjectDto) {
    return this.subjectsService.create(createSubjectDto);
    }

    @UseGuards(AuthGuard)
    @Get()
    findAll() {
        return this.subjectsService.findAll()
    }

    @UseGuards(AuthGuard)
    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT) 
    remove(@Param('id') id: string) {
        return this.subjectsService.remove(+id)
    }
}