import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUserDto } from './dto/createUsers.dto.js';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { UpdateUserXp } from './dto/updateUserXp.dto.js';




@Injectable()
export class UsersService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async create(dto: CreateUserDto) {
        const hash = await bcrypt.hash(dto.password, 10)
        return this.prisma.users.create({
            data: {
                name: dto.name,
                gmail: dto.gmail,
                password: hash,
            },
        });
    }

    async validarUser(dto: CreateUserDto) {
        const user = await this.prisma.users.findFirst({
            where: {
                name: dto.name,
                gmail: dto.gmail
            }
        })

        if (!user || !(await bcrypt.compare(dto.password, user.password))) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const payload = { sub: user.id, name: user.name };

        return { access_token: await this.jwtService.signAsync(payload) };
    }

    async findAll() {
        return this.prisma.users.findMany({
            select: {
                id: true,
                name: true,
                gmail: true,
                xp: true,
            }
        })
    }

    async remove(id: number) {
        try {
            await this.prisma.users.delete({ where: { id } })
        } catch (err) {
            return { mensage: "erro de delete" + err }
        }
    }

    findByName(name: string) {
        return this.prisma.users.findFirst({
            where: { name },
            select: {
                id: true,
                name: true,
                gmail: true,
                xp: true,
                avatar: true
            }
        })
    }

    findUser(name: string) {
        return this.prisma.users.findFirst({
            where: { name },
            select: {
                id: true,
                name: true,
                gmail: true,
                xp: true,
                avatar: true
            }
        })
    }

    findUserXp(name: string) {
        return this.prisma.users.findFirst({
            where: { name },
            select: {
                id: true,
                name: true,
                gmail: true,
                xp: true,
                avatar: true
            }
        })
    }

    async updateAvatar(name: string, filename: string) {
        await this.prisma.users.updateMany({
            where: { name },
            data: { avatar: filename },
        })
    }

    updateXp(dto: UpdateUserXp, id: number) {
        return this.prisma.users.update({
            where: { id},
            data: { xp: dto.xp }
        })
    }
}

