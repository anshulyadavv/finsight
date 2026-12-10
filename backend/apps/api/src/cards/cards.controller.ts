import { Controller, Get, Post, Delete, Param, Body, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { CardsService } from './cards.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Controller('cards')
@UseGuards(JwtAuthGuard)
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get()
  async getCards(@CurrentUser() user: User) {
    return this.cardsService.findAll(user.id);
  }

  @Post()
  async createCard(@CurrentUser() user: User, @Body() body: any) {
    return this.cardsService.create(user.id, body);
  }

  @Delete(':id')
  async deleteCard(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.cardsService.delete(user.id, id);
  }
}
