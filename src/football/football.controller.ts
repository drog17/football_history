import { Controller, Get } from '@nestjs/common';
import { FootballService } from './football.service';

@Controller('football')
export class FootballController {
  constructor(private readonly footballService: FootballService) {}

  @Get('teams')
  getTeams() {
    return this.footballService.getTeams();
  }

  @Get('players')
  getPlayers() {
    return this.footballService.getPlayers();
  }

  @Get('squads')
  getSquads() {
    return this.footballService.getSquads();
  }

  @Get('matches')
  getMatches() {
    return this.footballService.getMatches();
  }

  @Get('seasons')
  getSeasons() {
    return this.footballService.getSeasons();
  }
}
