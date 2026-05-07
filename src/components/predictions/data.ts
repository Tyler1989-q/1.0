// Group colors mapping
export const GROUP_COLORS: Record<string, string> = {
  A: '#F56565',
  B: '#9F7AEA',
  C: '#4299E1',
  D: '#F6AD55',
  E: '#48BB78',
  F: '#F687B3',
  G: '#38B2AC',
  H: '#ECC94B',
  I: '#ED8936',
  J: '#667EEA',
  K: '#D53F8C',
  L: '#319795',
};

// Team flag emojis
export const TEAM_FLAGS: Record<string, string> = {
  '法国': '🇫🇷', '西班牙': '🇪🇸', '英格兰': '🏴󠁧󠁢󠁥󠁮󠁧󠁿', '巴西': '🇧🇷',
  '阿根廷': '🇦🇷', '葡萄牙': '🇵🇹', '德国': '🇩🇪', '荷兰': '🇳🇱',
  '挪威': '🇳🇴', '比利时': '🇧🇪', '哥伦比亚': '🇨🇴', '摩洛哥': '🇲🇦',
  '日本': '🇯🇵', '美国': '🇺🇸', '乌拉圭': '🇺🇾', '墨西哥': '🇲🇽',
  '瑞士': '🇨🇭', '克罗地亚': '🇭🇷', '厄瓜多尔': '🇪🇨', '塞内加尔': '🇸🇳',
  '土耳其': '🇹🇷', '加拿大': '🇨🇦', '韩国': '🇰🇷', '澳大利亚': '🇦🇺',
  '苏格兰': '🏴󠁧󠁢󠁳󠁣󠁴󠁿', '巴拉圭': '🇵🇾', '捷克': '🇨🇿', '科特迪瓦': '🇨🇮',
  '突尼斯': '🇹🇳', '伊拉克': '🇮🇶', '乌兹别克斯坦': '🇺🇿', '奥地利': '🇦🇹',
  '阿尔及利亚': '🇩🇿', '新西兰': '🇳🇿', '埃及': '🇪🇬', '沙特': '🇸🇦',
  '巴拿马': '🇵🇦', '加纳': '🇬🇭', '波兰': '🇵🇱', '乌克兰': '🇺🇦',
  '威尔士': '🏴󠁧󠁢󠁷󠁬󠁳󠁿', '塞尔维亚': '🇷🇸', '丹麦': '🇩🇰', '伊朗': '🇮🇷',
  '哥斯达黎加': '🇨🇷', '喀麦隆': '🇨🇲', '尼日利亚': '🇳🇬', '洪都拉斯': '🇭🇳',
  '卡塔尔': '🇶🇦', '冰岛': '🇮🇸', '波黑': '🇧🇦', '北爱尔兰': '🇬🇧',
  '斯洛伐克': '🇸🇰', '瑞典': '🇸🇪', '俄罗斯': '🇷🇺', '秘鲁': '🇵🇪',
  '海地': '🇭🇹', '约旦': '🇯🇴', '朝鲜': '🇰🇵', '南非': '🇿🇦',
};

// FIFA rankings
export const FIFA_RANKINGS: Record<string, number> = {
  '法国': 3, '西班牙': 1, '英格兰': 11, '巴西': 5, '阿根廷': 2,
  '葡萄牙': 4, '德国': 9, '荷兰': 6, '挪威': 43, '比利时': 7,
  '哥伦比亚': 14, '摩洛哥': 8, '日本': 19, '美国': 15, '乌拉圭': 17,
  '墨西哥': 16, '瑞士': 10, '克罗地亚': 13, '厄瓜多尔': 24, '塞内加尔': 20,
  '土耳其': 28, '加拿大': 38, '韩国': 22, '澳大利亚': 23, '苏格兰': 32,
  '巴拉圭': 25, '捷克': 12, '科特迪瓦': 26, '突尼斯': 27, '伊拉克': 35,
  '乌兹别克斯坦': 40, '奥地利': 18, '阿尔及利亚': 33, '新西兰': 45, '埃及': 30,
  '沙特': 29, '巴拿马': 36, '加纳': 31, '波兰': 21, '乌克兰': 34,
  '丹麦': 37, '伊朗': 39, '威尔士': 41, '塞尔维亚': 42, '瑞典': 44,
};

// Team group assignment
export const TEAM_GROUPS: Record<string, string> = {
  '法国': 'I', '西班牙': 'H', '英格兰': 'L', '巴西': 'C', '阿根廷': 'J',
  '葡萄牙': 'K', '德国': 'E', '荷兰': 'G', '挪威': 'I', '比利时': 'G',
  '哥伦比亚': 'K', '摩洛哥': 'C', '日本': 'F', '美国': 'D', '乌拉圭': 'H',
  '墨西哥': 'A', '瑞士': 'B', '克罗地亚': 'L', '厄瓜多尔': 'E', '塞内加尔': 'B',
  '土耳其': 'D', '加拿大': 'B', '韩国': 'A', '澳大利亚': 'D', '苏格兰': 'C',
  '巴拉圭': 'D', '捷克': 'A', '科特迪瓦': 'E', '突尼斯': 'F', '伊拉克': 'I',
  '乌兹别克斯坦': 'K', '奥地利': 'J', '阿尔及利亚': 'J', '新西兰': 'G', '埃及': 'G',
  '沙特': 'H', '巴拿马': 'L', '加纳': 'L', '波兰': 'C', '乌克兰': 'E',
  '丹麦': 'A', '伊朗': 'H', '威尔士': 'J', '塞尔维亚': 'F', '瑞典': 'E',
  '冰岛': 'A', '波黑': 'B', '北爱尔兰': 'C', '斯洛伐克': 'D', '俄罗斯': 'F',
  '秘鲁': 'H', '海地': 'C', '约旦': 'J', '朝鲜': 'K', '南非': 'L',
};

// Winner odds data
export interface OddsTeam {
  rank: number;
  name: string;
  odds: string;
  impliedPercent: number;
  fifaRank: number;
  keyAdvantage: string;
}

export const WINNER_ODDS: OddsTeam[] = [
  { rank: 1, name: '法国', odds: '+500', impliedPercent: 16.7, fifaRank: 3, keyAdvantage: '姆巴佩领衔豪华阵容' },
  { rank: 2, name: '西班牙', odds: '+500', impliedPercent: 16.7, fifaRank: 1, keyAdvantage: 'FIFA排名世界第一' },
  { rank: 3, name: '英格兰', odds: '+650', impliedPercent: 13.3, fifaRank: 11, keyAdvantage: '凯恩+贝林厄姆双核' },
  { rank: 4, name: '巴西', odds: '+800', impliedPercent: 11.1, fifaRank: 5, keyAdvantage: '锋线天赋溢出' },
  { rank: 5, name: '阿根廷', odds: '+850', impliedPercent: 10.5, fifaRank: 2, keyAdvantage: '卫冕冠军+梅西' },
  { rank: 6, name: '葡萄牙', odds: '+1100', impliedPercent: 8.3, fifaRank: 4, keyAdvantage: '中场深度惊人' },
  { rank: 7, name: '德国', odds: '+1400', impliedPercent: 6.7, fifaRank: 9, keyAdvantage: '穆西亚拉+维尔茨双核' },
  { rank: 8, name: '荷兰', odds: '+2000', impliedPercent: 4.8, fifaRank: 6, keyAdvantage: '范戴克领衔防线' },
  { rank: 9, name: '挪威', odds: '+3000', impliedPercent: 3.2, fifaRank: 43, keyAdvantage: '哈兰德超级射手' },
  { rank: 10, name: '比利时', odds: '+3500', impliedPercent: 2.8, fifaRank: 7, keyAdvantage: '黄金一代末班车' },
  { rank: 11, name: '哥伦比亚', odds: '+4000', impliedPercent: 2.4, fifaRank: 14, keyAdvantage: '路易斯·迪亚斯' },
  { rank: 12, name: '摩洛哥', odds: '+5000', impliedPercent: 2.0, fifaRank: 8, keyAdvantage: '2022四强经验' },
  { rank: 13, name: '日本', odds: '+5000', impliedPercent: 2.0, fifaRank: 19, keyAdvantage: '团队纪律+战术' },
  { rank: 14, name: '美国', odds: '+6000', impliedPercent: 1.6, fifaRank: 15, keyAdvantage: '东道主优势' },
  { rank: 15, name: '乌拉圭', odds: '+6500', impliedPercent: 1.5, fifaRank: 17, keyAdvantage: '淘汰赛经验' },
  { rank: 16, name: '墨西哥', odds: '+7500', impliedPercent: 1.3, fifaRank: 16, keyAdvantage: '揭幕战东道主' },
  { rank: 17, name: '瑞士', odds: '+8000', impliedPercent: 1.2, fifaRank: 10, keyAdvantage: '防守组织严密' },
  { rank: 18, name: '克罗地亚', odds: '+8000', impliedPercent: 1.2, fifaRank: 13, keyAdvantage: '莫德里奇绝唱' },
];

// All 48 teams for simulator dropdown
export const ALL_TEAMS = [
  '法国', '西班牙', '英格兰', '巴西', '阿根廷', '葡萄牙', '德国', '荷兰',
  '挪威', '比利时', '哥伦比亚', '摩洛哥', '日本', '美国', '乌拉圭', '墨西哥',
  '瑞士', '克罗地亚', '厄瓜多尔', '塞内加尔', '土耳其', '加拿大', '韩国',
  '澳大利亚', '苏格兰', '巴拉圭', '捷克', '科特迪瓦', '突尼斯', '伊拉克',
  '乌兹别克斯坦', '奥地利', '阿尔及利亚', '新西兰', '埃及', '沙特',
  '巴拿马', '加纳', '波兰', '乌克兰', '丹麦', '伊朗', '威尔士',
  '塞尔维亚', '瑞典', '冰岛', '波黑', '南非',
];

// Bracket types
export interface BracketTeam {
  name: string;
  probability: number;
  source?: string;
}

export interface BracketMatch {
  id: string;
  round: string;
  teamA: BracketTeam;
  teamB: BracketTeam;
  position: { x: number; y: number };
  nextMatchId?: string;
}

// Bracket data - Left Half
export const BRACKET_LEFT_RO16: BracketMatch[] = [
  { id: 'L1', round: '1/16决赛', teamA: { name: '墨西哥', probability: 62, source: '1A' }, teamB: { name: '苏格兰', probability: 38, source: '3C' }, position: { x: 0, y: 0 } },
  { id: 'L2', round: '1/16决赛', teamA: { name: '加拿大', probability: 45, source: '2B' }, teamB: { name: '日本', probability: 55, source: '2F' }, position: { x: 0, y: 1 } },
  { id: 'L3', round: '1/16决赛', teamA: { name: '巴西', probability: 78, source: '1C' }, teamB: { name: '巴拉圭', probability: 22, source: '3D' }, position: { x: 0, y: 2 } },
  { id: 'L4', round: '1/16决赛', teamA: { name: '土耳其', probability: 48, source: '2D' }, teamB: { name: '厄瓜多尔', probability: 52, source: '2E' }, position: { x: 0, y: 3 } },
  { id: 'L5', round: '1/16决赛', teamA: { name: '德国', probability: 75, source: '1E' }, teamB: { name: '捷克', probability: 25, source: '3A' }, position: { x: 0, y: 4 } },
  { id: 'L6', round: '1/16决赛', teamA: { name: '韩国', probability: 42, source: '2A' }, teamB: { name: '摩洛哥', probability: 58, source: '2C' }, position: { x: 0, y: 5 } },
  { id: 'L7', round: '1/16决赛', teamA: { name: '瑞士', probability: 68, source: '1B' }, teamB: { name: '科特迪瓦', probability: 32, source: '3E' }, position: { x: 0, y: 6 } },
  { id: 'L8', round: '1/16决赛', teamA: { name: '美国', probability: 72, source: '1D' }, teamB: { name: '突尼斯', probability: 28, source: '3F' }, position: { x: 0, y: 7 } },
];

export const BRACKET_LEFT_QF: BracketMatch[] = [
  { id: 'L-QF1', round: '1/8决赛', teamA: { name: '墨西哥', probability: 51 }, teamB: { name: '日本', probability: 49 }, position: { x: 1, y: 0 } },
  { id: 'L-QF2', round: '1/8决赛', teamA: { name: '巴西', probability: 72 }, teamB: { name: '厄瓜多尔', probability: 28 }, position: { x: 1, y: 1 } },
  { id: 'L-QF3', round: '1/8决赛', teamA: { name: '德国', probability: 56 }, teamB: { name: '摩洛哥', probability: 44 }, position: { x: 1, y: 2 } },
  { id: 'L-QF4', round: '1/8决赛', teamA: { name: '瑞士', probability: 54 }, teamB: { name: '美国', probability: 46 }, position: { x: 1, y: 3 } },
];

export const BRACKET_LEFT_SF: BracketMatch[] = [
  { id: 'L-SF1', round: '1/4决赛', teamA: { name: '墨西哥', probability: 35 }, teamB: { name: '巴西', probability: 65 }, position: { x: 2, y: 0 } },
  { id: 'L-SF2', round: '1/4决赛', teamA: { name: '德国', probability: 58 }, teamB: { name: '瑞士', probability: 42 }, position: { x: 2, y: 1 } },
];

export const BRACKET_LEFT_FINALIST: BracketMatch[] = [
  { id: 'L-F', round: '半决赛', teamA: { name: '巴西', probability: 55 }, teamB: { name: '德国', probability: 45 }, position: { x: 3, y: 0 } },
];

// Bracket data - Right Half
export const BRACKET_RIGHT_RO16: BracketMatch[] = [
  { id: 'R1', round: '1/16决赛', teamA: { name: '比利时', probability: 76, source: '1G' }, teamB: { name: '伊拉克', probability: 24, source: '3I' }, position: { x: 0, y: 0 } },
  { id: 'R2', round: '1/16决赛', teamA: { name: '乌拉圭', probability: 53, source: '2H' }, teamB: { name: '奥地利', probability: 47, source: '2J' }, position: { x: 0, y: 1 } },
  { id: 'R3', round: '1/16决赛', teamA: { name: '法国', probability: 82, source: '1I' }, teamB: { name: '乌兹别克', probability: 18, source: '3K' }, position: { x: 0, y: 2 } },
  { id: 'R4', round: '1/16决赛', teamA: { name: '哥伦比亚', probability: 51, source: '2K' }, teamB: { name: '克罗地亚', probability: 49, source: '2L' }, position: { x: 0, y: 3 } },
  { id: 'R5', round: '1/16决赛', teamA: { name: '阿根廷', probability: 85, source: '1J' }, teamB: { name: '新西兰', probability: 15, source: '3G' }, position: { x: 0, y: 4 } },
  { id: 'R6', round: '1/16决赛', teamA: { name: '埃及', probability: 44, source: '2G' }, teamB: { name: '挪威', probability: 56, source: '2I' }, position: { x: 0, y: 5 } },
  { id: 'R7', round: '1/16决赛', teamA: { name: '西班牙', probability: 80, source: '1H' }, teamB: { name: '阿尔及利亚', probability: 20, source: '3J' }, position: { x: 0, y: 6 } },
  { id: 'R8', round: '1/16决赛', teamA: { name: '英格兰', probability: 78, source: '1L' }, teamB: { name: '沙特', probability: 22, source: '3H' }, position: { x: 0, y: 7 } },
];

export const BRACKET_RIGHT_QF: BracketMatch[] = [
  { id: 'R-QF1', round: '1/8决赛', teamA: { name: '比利时', probability: 60 }, teamB: { name: '乌拉圭', probability: 40 }, position: { x: 1, y: 0 } },
  { id: 'R-QF2', round: '1/8决赛', teamA: { name: '法国', probability: 68 }, teamB: { name: '哥伦比亚', probability: 32 }, position: { x: 1, y: 1 } },
  { id: 'R-QF3', round: '1/8决赛', teamA: { name: '阿根廷', probability: 62 }, teamB: { name: '挪威', probability: 38 }, position: { x: 1, y: 2 } },
  { id: 'R-QF4', round: '1/8决赛', teamA: { name: '西班牙', probability: 58 }, teamB: { name: '英格兰', probability: 42 }, position: { x: 1, y: 3 } },
];

export const BRACKET_RIGHT_SF: BracketMatch[] = [
  { id: 'R-SF1', round: '1/4决赛', teamA: { name: '法国', probability: 62 }, teamB: { name: '比利时', probability: 38 }, position: { x: 2, y: 0 } },
  { id: 'R-SF2', round: '1/4决赛', teamA: { name: '阿根廷', probability: 55 }, teamB: { name: '西班牙', probability: 45 }, position: { x: 2, y: 1 } },
];

export const BRACKET_RIGHT_FINALIST: BracketMatch[] = [
  { id: 'R-F', round: '半决赛', teamA: { name: '法国', probability: 58 }, teamB: { name: '阿根廷', probability: 42 }, position: { x: 3, y: 0 } },
];

// Final
export const BRACKET_FINAL: BracketMatch[] = [
  { id: 'FINAL', round: '决赛', teamA: { name: '巴西', probability: 48 }, teamB: { name: '法国', probability: 52 }, position: { x: 4, y: 0 } },
];

// Key matchups
export interface KeyMatchup {
  id: number;
  teamA: string;
  teamB: string;
  round: string;
  description: string;
  predictedWinner: string;
  winProbability: number;
  keyStat: string;
  tagline: string;
}

export const KEY_MATCHUPS: KeyMatchup[] = [
  {
    id: 1,
    teamA: '巴西', teamB: '摩洛哥',
    round: '小组赛C组',
    description: '五星巴西迎战2022四强摩洛哥，C组最强对决',
    predictedWinner: '巴西', winProbability: 68,
    keyStat: '巴西近6届世界杯5次进8强',
    tagline: '五星巴西 vs 非洲之光',
  },
  {
    id: 2,
    teamA: '法国', teamB: '挪威',
    round: '小组赛I组',
    description: '姆巴佩vs哈兰德，当世两大超级射手的直接对话',
    predictedWinner: '法国', winProbability: 58,
    keyStat: '两队总身价超€2.5B',
    tagline: '姆巴佩 vs 哈兰德',
  },
  {
    id: 3,
    teamA: '阿根廷', teamB: '奥地利',
    round: '小组赛J组',
    description: '卫冕冠军对阵朗尼克高压逼抢体系',
    predictedWinner: '阿根廷', winProbability: 62,
    keyStat: '梅西第6次世界杯出征',
    tagline: '卫冕冠军的考验',
  },
  {
    id: 4,
    teamA: '西班牙', teamB: '乌拉圭',
    round: '小组赛H组',
    description: '欧洲杯冠军vs南美劲旅，技术流vs硬朗派',
    predictedWinner: '西班牙', winProbability: 65,
    keyStat: '西班牙FIFA排名#1',
    tagline: '小组王者之争',
  },
  {
    id: 5,
    teamA: '德国', teamB: '厄瓜多尔',
    round: '小组赛E组',
    description: '四冠王对阵2022黑马，凯塞多vs维尔茨中场大战',
    predictedWinner: '德国', winProbability: 60,
    keyStat: '穆西亚拉+维尔茨双核驱动',
    tagline: '四冠王 vs 南美黑马',
  },
  {
    id: 6,
    teamA: '巴西', teamB: '法国',
    round: '决赛(预测)',
    description: '球王之争的终极舞台，维尼修斯vs姆巴佩',
    predictedWinner: '法国', winProbability: 52,
    keyStat: '近5次交锋法国3胜1平1负',
    tagline: '终极对决',
  },
];

// Dark horse teams
export interface DarkHorseTeam {
  name: string;
  probability: string;
  description: string;
  keyPlayer: string;
  reason: string;
}

export const DARK_HORSE_TEAMS: DarkHorseTeam[] = [
  {
    name: '厄瓜多尔',
    probability: '8%',
    description: ' rock-solid defense, Caicedo领衔中场',
    keyPlayer: '莫伊塞斯·凯塞多',
    reason: ' rock-solid defense, Caicedo',
  },
  {
    name: '塞内加尔',
    probability: '6%',
    description: 'AFCON冠军，非洲杯夺冠证明实力',
    keyPlayer: '萨迪奥·马内',
    reason: 'AFCON champs, Mane',
  },
  {
    name: '哥伦比亚',
    probability: '10%',
    description: '28场不败纪录，Copa America决赛选手',
    keyPlayer: '路易斯·迪亚斯',
    reason: '28-game unbeaten, Copa finalists',
  },
  {
    name: '土耳其',
    probability: '5%',
    description: '居莱尔+恰尔汗奥卢双核驱动',
    keyPlayer: '阿尔达·居莱尔',
    reason: 'Guler + Calhanoglu',
  },
];

// Simulator mock analysis data generator
export function generateMatchAnalysis(teamA: string, teamB: string) {
  const rankA = FIFA_RANKINGS[teamA] || 50;
  const rankB = FIFA_RANKINGS[teamB] || 50;
  const rankDiff = rankB - rankA; // Positive means A is better

  // Simple algorithm: base win probability from rank difference
  let winProbA = 50 + rankDiff * 1.5;
  winProbA = Math.max(15, Math.min(85, winProbA));
  const winProbB = 100 - winProbA - 15; // 15% for draw
  const drawProb = 15;

  // Predicted score
  const expectedGoalsA = Math.max(0.5, Math.min(3.5, 1.5 + rankDiff * 0.04));
  const expectedGoalsB = Math.max(0.5, Math.min(3, 1.2 - rankDiff * 0.03));
  const scoreA = Math.round(expectedGoalsA);
  const scoreB = Math.round(expectedGoalsB);

  const totalGoals = (expectedGoalsA + expectedGoalsB).toFixed(1);
  const bothScoreProb = Math.round(50 + rankDiff * 0.5);

  // Head to head history (mock)
  const h2hTotal = 5 + Math.floor(Math.random() * 5);
  const h2hWinsA = Math.round(h2hTotal * (winProbA / 100));
  const h2hWinsB = Math.round(h2hTotal * (winProbB / 100));
  const h2hDraws = h2hTotal - h2hWinsA - h2hWinsB;

  return {
    winProbA: Math.round(winProbA),
    winProbB: Math.round(winProbB),
    drawProb,
    predictedScoreA: scoreA,
    predictedScoreB: scoreB,
    totalGoals,
    bothScoreProb: Math.min(95, Math.max(20, bothScoreProb)),
    corners: Math.round(8 + (rankDiff * 0.1)),
    confidence: Math.round(60 + Math.abs(rankDiff) * 0.8),
    rankDiff,
    recentFormA: `${Math.round(5 + Math.random() * 5)}胜${Math.round(Math.random() * 3)}平${Math.round(Math.random() * 2)}负`,
    recentFormB: `${Math.round(4 + Math.random() * 5)}胜${Math.round(Math.random() * 4)}平${Math.round(Math.random() * 3)}负`,
    h2h: `近${h2hTotal}次: ${teamA}${h2hWinsA}胜${h2hDraws}平${h2hWinsB}负`,
    depthA: Math.round(70 + Math.random() * 25),
    depthB: Math.round(70 + Math.random() * 25),
    factors: [
      {
        label: 'FIFA排名差距',
        value: `${teamA} #${rankA} vs ${teamB} #${rankB} — ${Math.abs(rankDiff) < 10 ? '微弱优势' : Math.abs(rankDiff) < 25 ? '明显优势' : '巨大优势'}`,
      },
      {
        label: '近期状态',
        value: `${teamA}近10场表现稳定，${teamB}近10场状态${Math.random() > 0.5 ? '良好' : '起伏'}`,
      },
      {
        label: '历史交锋',
        value: `近${h2hTotal}次交锋: ${teamA}${h2hWinsA}胜${h2hDraws}平${h2hWinsB}负`,
      },
      {
        label: '阵容深度',
        value: `${teamA}阵容深度指数: ${Math.round(70 + Math.random() * 25)}/100，${teamB}: ${Math.round(70 + Math.random() * 25)}/100`,
      },
    ],
  };
}
