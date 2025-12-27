import { TennisGame } from './TennisGame';

const PLAYER_1_LABEL = 'player1';
const PLAYER_2_LABEL = 'player2';

export class TennisGame1 implements TennisGame {
  private m_score1: number = 0;
  private m_score2: number = 0;

  constructor() {}

  wonPoint(playerName: string): void {
    if (playerName === PLAYER_1_LABEL)
      this.m_score1 += 1;
    else
      this.m_score2 += 1;
  }

  getDrawScore(drawScore: number) {
    switch (drawScore) {
        case 0:
          return 'Love-All';
        case 1:
          return 'Fifteen-All';
        case 2:
          return 'Thirty-All';
        default:
          return 'Deuce';
    }
  }

  getScore(): string {
    let score: string = '';
    let tempScore: number = 0;
    if (this.m_score1 === this.m_score2) {
      return this.getDrawScore(this.m_score1);
    }
    else if (this.m_score1 >= 4 || this.m_score2 >= 4) {
      const minusResult: number = this.m_score1 - this.m_score2;
      if (minusResult === 1) score = `Advantage ${PLAYER_1_LABEL}`;
      else if (minusResult === -1) score = `Advantage ${PLAYER_2_LABEL}`;
      else if (minusResult >= 2) score = `Win for ${PLAYER_1_LABEL}`;
      else score = `Win for ${PLAYER_2_LABEL}`;
    }
    else {
      for (let i = 1; i < 3; i++) {
        if (i === 1) tempScore = this.m_score1;
        else { score += '-'; tempScore = this.m_score2; }
        switch (tempScore) {
          case 0:
            score += 'Love';
            break;
          case 1:
            score += 'Fifteen';
            break;
          case 2:
            score += 'Thirty';
            break;
          case 3:
            score += 'Forty';
            break;
        }
      }
    }
    return score;
  }
}
