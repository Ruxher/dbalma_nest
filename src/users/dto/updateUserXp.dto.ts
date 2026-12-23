import { IsInt } from 'class-validator';


export class UpdateUserXp {
    @IsInt()
    xp: number;
}