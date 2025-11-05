// import { Injectable } from '@nestjs/common';
// import { execSync } from 'child_process';
// import * as fs from 'fs';
// import * as path from 'path';
// import Papa from 'papaparse';

// @Injectable()
// export class FootballService {
//   private readonly dataset = 'michals22/champions-league-seasons-19911992-20232024';
//   private readonly dataPath = path.join(__dirname, '..', '..', 'data');

//   private readonly files = [
//     'group_stage.csv',
//     'knock_out_stage.csv',
//     'secound_group_stage.csv',
//     'players_list.csv',
//     'squads.csv',
//     'teams.csv',
//     'seasons.csv',
//   ];

//   constructor() {
//     if (!fs.existsSync(this.dataPath)) {
//       fs.mkdirSync(this.dataPath, { recursive: true });
//     }
//   }

//   private downloadFile(file: string) {
//     const filePath = path.join(this.dataPath, file);
//     if (fs.existsSync(filePath)) return; // уже скачано

//     console.log(`⬇️ Скачиваем ${file}...`);
//     execSync(
//       `kaggle datasets download -d ${this.dataset} -f ${file} -p ${this.dataPath} --unzip`,
//       { stdio: 'inherit' },
//     );
//   }

//   private parseCsv(file: string): any[] {
//     const filePath = path.join(this.dataPath, file);
//     const content = fs.readFileSync(filePath, 'utf8');
//     const parsed = Papa.parse(content, { header: true, skipEmptyLines: true });
//     return parsed.data;
//   }

//   getTeams() {
//     this.downloadFile('teams.csv');
//     return this.parseCsv('teams.csv');
//   }

//   getPlayers() {
//     this.downloadFile('players_list.csv');
//     return this.parseCsv('players_list.csv');
//   }

//   getSquads() {
//     this.downloadFile('squads.csv');
//     return this.parseCsv('squads.csv');
//   }

//   getMatches() {
//     // объединяем все матчи из групп и плей-офф
//     ['group_stage.csv', 'knock_out_stage.csv', 'secound_group_stage.csv'].forEach((f) =>
//       this.downloadFile(f),
//     );

//     const all = [
//       ...this.parseCsv('group_stage.csv'),
//       ...this.parseCsv('knock_out_stage.csv'),
//       ...this.parseCsv('secound_group_stage.csv'),
//     ];
//     return all;
//   }

//   getSeasons() {
//     this.downloadFile('seasons.csv');
//     return this.parseCsv('seasons.csv');
//   }
// }

import { Injectable } from '@nestjs/common';
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import Papa from 'papaparse';

@Injectable()
export class FootballService {
  private readonly dataset = 'michals22/champions-league-seasons-19911992-20232024';
  private readonly dataPath = path.join(__dirname, '..', '..', 'data');

  constructor() {
    if (!fs.existsSync(this.dataPath)) {
      fs.mkdirSync(this.dataPath, { recursive: true });
    }
  }

  // 🔽 Скачивание CSV с Kaggle (один раз)
  private downloadFile(file: string) {
    const filePath = path.join(this.dataPath, file);
    if (fs.existsSync(filePath)) return;
    console.log(`⬇️ Скачиваем ${file}...`);
    execSync(
      `kaggle datasets download -d ${this.dataset} -f ${file} -p ${this.dataPath} --unzip`,
      { stdio: 'inherit' },
    );
  }

  // 📄 Парсинг CSV → JSON
  private parseCsv(file: string): any[] {
    const filePath = path.join(this.dataPath, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const parsed = Papa.parse(content, { header: true, skipEmptyLines: true });
    return parsed.data;
  }

  // ⚽️ Команды
  getTeams() {
    this.downloadFile('teams.csv');
    const data = this.parseCsv('teams.csv');

    return data.map((t: any) => ({
      id: t.team_id || t.ID || null,
      name: t.team_name || t.Team || '—',
      country: t.Country || '—',
      founded: t.Founded || '—',
      stadium: t.Stadium || '—',
      group: t.group_name || null,
      status: t.group_stage_place || null,
      season: t.season_id || null,
    }));
  }

  // 👥 Игроки
  getPlayers() {
    this.downloadFile('players_list.csv');
    const data = this.parseCsv('players_list.csv');
    return data.map((p: any) => ({
      id: p.player_id || null,
      name: p.player_name || p.name || '—',
      position: p.position || p.Pos || '—',
      nationality: p.nationality || '—',
      age: p.age || '—',
      teamId: p.team_id || null,
    }));
  }

  // 🧩 Составы
  getSquads() {
    this.downloadFile('squads.csv');
    const data = this.parseCsv('squads.csv');
    return data.map((s: any) => ({
      season: s.season_id || null,
      teamId: s.team_id || null,
      playerId: s.player_id || null,
    }));
  }

  // 🏆 Матчи
  getMatches() {
    const files = ['group_stage.csv', 'knock_out_stage.csv', 'secound_group_stage.csv'];
    files.forEach((f) => this.downloadFile(f));

    const all = files.flatMap((f) => this.parseCsv(f));

    return all.map((m: any) => ({
      season: m.Season || m.season_id || '—',
      date: m.Date || m.date || '—',
      homeTeam: m.HomeTeam || m.home_team || m.team1 || '—',
      awayTeam: m.AwayTeam || m.away_team || m.team2 || '—',
      homeGoals: m.HomeGoals || m.home_goals || m.score1 || 0,
      awayGoals: m.AwayGoals || m.away_goals || m.score2 || 0,
      stage: m.Stage || m.Round || m.group_name || '—',
    }));
  }

  // 📅 Сезоны
  getSeasons() {
    this.downloadFile('seasons.csv');
    const data = this.parseCsv('seasons.csv');
    return data.map((s: any) => ({
      id: s.id || s.season_id || null,
      year: s.season_name || s.year || '—',
      startYear: s.start_year || '—',
      endYear: s.end_year || '—',
    }));
  }
}
