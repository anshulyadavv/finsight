import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Controller('subscriptions')
@UseGuards(JwtAuthGuard)
export class SubscriptionsController {
  constructor(private readonly subService: SubscriptionsService) {}

  @Get()
  async getSubscriptions(@CurrentUser() user: User) {
    return this.subService.findAll(user.id);
  }

  @Post()
  async createSubscription(@CurrentUser() user: User, @Body() body: any) {
    return this.subService.create(user.id, body);
  }

  @Patch(':id')
  async updateSubscription(
    @CurrentUser() user: User,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: any,
  ) {
    return this.subService.update(user.id, id, body);
  }

  @Delete(':id')
  async deleteSubscription(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.subService.delete(user.id, id);
  }
}
