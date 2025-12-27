import { TennisGame } from "./TennisGame";

const PLAYER_1_LABEL = "player1";
const PLAYER_2_LABEL = "player2";

export class TennisGame1 implements TennisGame {
  private m_score1: number = 0;
  private m_score2: number = 0;

  constructor() {}

  wonPoint(playerName: string): void {
    if (playerName === PLAYER_1_LABEL) this.m_score1 += 1;
    else this.m_score2 += 1;
  }

  normalScoreToTennisScore(normalScore: number) {
    switch (normalScore) {
      case 0:
        return "Love";
      case 1:
        return "Fifteen";
      case 2:
        return "Thirty";
      default:
        return "Forty";
    }
  }

  getDrawScore() {
    switch (this.m_score1) {
      case 0:
        return "Love-All";
      case 1:
        return "Fifteen-All";
      case 2:
        return "Thirty-All";
      default:
        return "Deuce";
    }
  }

  getWonScore() {
    if (this.m_score1 > this.m_score2) return `Win for ${PLAYER_1_LABEL}`;
    return `Win for ${PLAYER_2_LABEL}`;
  }

  getAdvantageScore() {
    if (this.m_score1 > this.m_score2) return `Advantage ${PLAYER_1_LABEL}`;
    return `Advantage ${PLAYER_2_LABEL}`;
  }

  getStandardScoring() {
    let score = this.normalScoreToTennisScore(this.m_score1);
    score += "-";
    score += this.normalScoreToTennisScore(this.m_score2);
    return score;
  }

  getScore(): string {
    if (this.m_score1 === this.m_score2) {
      return this.getDrawScore();
    } else if (this.m_score1 >= 4 || this.m_score2 >= 4) {
      const diff: number = Math.abs(this.m_score1 - this.m_score2);
      if (diff === 1) {
        return this.getAdvantageScore();
      }
      return this.getWonScore();
    } else {
      return this.getStandardScoring();
    }
  }
}
