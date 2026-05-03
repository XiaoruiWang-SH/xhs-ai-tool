export interface HotKeyword {
  word: string;
  score: number;
  category: 'title' | 'content' | 'general';
}

export interface TrafficWord {
  word: string;
  type: 'trending' | 'seo' | 'popular';
  description: string;
}

export interface ForbiddenWord {
  word: string;
  level: 'high' | 'medium' | 'low';
  suggestion: string;
  position: {
    start: number;
    end: number;
  };
}

export interface ContentAnalysis {
  hotKeywords: HotKeyword[];
  trafficWords: TrafficWord[];
  forbiddenWords: ForbiddenWord[];
  readabilityScore: number;
  engagementScore: number;
  seoScore: number;
  overallScore: number;
  suggestions: AnalysisSuggestion[];
}

export interface AnalysisSuggestion {
  id: string;
  type: 'improvement' | 'warning' | 'tip';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export const popularTrafficWords: TrafficWord[] = [
  { word: '分享', type: 'popular', description: '高互动关键词' },
  { word: '推荐', type: 'popular', description: '高点击关键词' },
  { word: '教程', type: 'trending', description: '热门搜索词' },
  { word: '干货', type: 'trending', description: '热门搜索词' },
  { word: '测评', type: 'popular', description: '高收藏关键词' },
  { word: '体验', type: 'popular', description: '高互动关键词' },
  { word: '日常', type: 'popular', description: '高流量关键词' },
  { word: '好物', type: 'trending', description: '热门搜索词' },
  { word: '穿搭', type: 'trending', description: '热门搜索词' },
  { word: '护肤', type: 'trending', description: '热门搜索词' },
  { word: '化妆', type: 'popular', description: '高流量关键词' },
  { word: '美食', type: 'trending', description: '热门搜索词' },
  { word: '探店', type: 'popular', description: '高互动关键词' },
  { word: '旅行', type: 'trending', description: '热门搜索词' },
  { word: '学习', type: 'popular', description: '高收藏关键词' },
  { word: '技巧', type: 'seo', description: 'SEO优化词' },
  { word: '方法', type: 'seo', description: 'SEO优化词' },
  { word: '攻略', type: 'seo', description: 'SEO优化词' },
  { word: '指南', type: 'seo', description: 'SEO优化词' },
  { word: '新手', type: 'popular', description: '高流量关键词' },
  { word: '入门', type: 'popular', description: '高流量关键词' },
  { word: '平价', type: 'trending', description: '热门搜索词' },
  { word: '学生党', type: 'trending', description: '热门搜索词' },
  { word: '女生', type: 'popular', description: '高流量关键词' },
  { word: '男生', type: 'popular', description: '高流量关键词' },
  { word: '情侣', type: 'popular', description: '高互动关键词' },
  { word: '闺蜜', type: 'popular', description: '高互动关键词' },
  { word: '一人食', type: 'trending', description: '热门搜索词' },
  { word: '独居', type: 'trending', description: '热门搜索词' },
  { word: '租房', type: 'popular', description: '高流量关键词' },
  { word: '装修', type: 'popular', description: '高流量关键词' },
  { word: '收纳', type: 'trending', description: '热门搜索词' },
  { word: '清洁', type: 'popular', description: '高流量关键词' },
  { word: '养生', type: 'trending', description: '热门搜索词' },
  { word: '健身', type: 'popular', description: '高流量关键词' },
  { word: '减肥', type: 'trending', description: '热门搜索词' },
  { word: '减脂', type: 'trending', description: '热门搜索词' },
  { word: '增肌', type: 'popular', description: '高流量关键词' },
];

export const forbiddenWordList: { word: string; level: 'high' | 'medium' | 'low'; suggestion: string }[] = [
  { word: '最', level: 'high', suggestion: '建议使用"很"、"非常"、"特别"等词代替' },
  { word: '第一', level: 'high', suggestion: '建议使用"前列"、"领先"等词代替' },
  { word: '顶级', level: 'high', suggestion: '建议使用"高端"、"优质"等词代替' },
  { word: '独家', level: 'high', suggestion: '建议使用"限定"、"专属"等词代替' },
  { word: '唯一', level: 'high', suggestion: '建议使用"独特"、"稀有"等词代替' },
  { word: '绝对', level: 'high', suggestion: '建议使用"相当"、"非常"等词代替' },
  { word: '国家级', level: 'high', suggestion: '请提供相关资质证明或修改表述' },
  { word: '世界级', level: 'high', suggestion: '请提供相关资质证明或修改表述' },
  { word: '最高级', level: 'high', suggestion: '建议使用"高端"、"优质"等词代替' },
  { word: '首选', level: 'high', suggestion: '建议使用"推荐"、"优选"等词代替' },
  { word: '极致', level: 'high', suggestion: '建议使用"非常"、"极其"等词代替' },
  { word: '永久', level: 'high', suggestion: '建议使用"长期"、"持久"等词代替' },
  { word: '万能', level: 'high', suggestion: '建议使用"实用"、"多用"等词代替' },
  { word: '秒杀', level: 'medium', suggestion: '建议使用"限时"、"特惠"等词代替' },
  { word: '爆款', level: 'medium', suggestion: '建议使用"热门"、"热销"等词代替' },
  { word: '神级', level: 'medium', suggestion: '建议使用"优秀"、"出色"等词代替' },
  { word: '王者', level: 'medium', suggestion: '建议使用"优秀"、"领先"等词代替' },
  { word: '冠军', level: 'medium', suggestion: '请提供相关证明或修改表述' },
  { word: '史无前例', level: 'medium', suggestion: '建议使用"前所未有"、"罕见"等词代替' },
  { word: '100%', level: 'low', suggestion: '建议使用"几乎"、"基本"等词代替' },
  { word: '完美', level: 'low', suggestion: '建议使用"不错"、"很好"等词代替' },
  { word: '神奇', level: 'low', suggestion: '建议使用"不错"、"有效"等词代替' },
  { word: '奇迹', level: 'low', suggestion: '建议使用"惊喜"、"意外"等词代替' },
];

export function analyzeContent(title: string, content: string): ContentAnalysis {
  const fullText = `${title} ${content}`;
  const lowerText = fullText.toLowerCase();

  const hotKeywords = extractHotKeywords(title, content);
  const trafficWords = extractTrafficWords(lowerText);
  const forbiddenWords = detectForbiddenWords(lowerText);
  const readabilityScore = calculateReadabilityScore(content);
  const engagementScore = calculateEngagementScore(title, content);
  const seoScore = calculateSEOScore(title, content, trafficWords);
  const overallScore = Math.round((readabilityScore + engagementScore + seoScore) / 3);
  const suggestions = generateSuggestions(
    title,
    content,
    forbiddenWords,
    trafficWords,
    readabilityScore,
    engagementScore,
    seoScore
  );

  return {
    hotKeywords,
    trafficWords,
    forbiddenWords,
    readabilityScore,
    engagementScore,
    seoScore,
    overallScore,
    suggestions,
  };
}

function extractHotKeywords(title: string, content: string): HotKeyword[] {
  const keywords: HotKeyword[] = [];
  const wordFreq: Map<string, { count: number; inTitle: boolean; inContent: boolean }> = new Map();

  const words = [...title.split(/[\s，。！？、；：""''（）【】\n]+/), ...content.split(/[\s，。！？、；：""''（）【】\n]+/)]
    .filter((w) => w.length >= 2);

  words.forEach((word) => {
    const existing = wordFreq.get(word);
    if (existing) {
      wordFreq.set(word, {
        count: existing.count + 1,
        inTitle: existing.inTitle || words.indexOf(word) < title.split(/[\s，。！？、；：""''（）【】\n]+/).length,
        inContent: true,
      });
    } else {
      wordFreq.set(word, {
        count: 1,
        inTitle: words.indexOf(word) < title.split(/[\s，。！？、；：""''（）【】\n]+/).length,
        inContent: words.indexOf(word) >= title.split(/[\s，。！？、；：""''（）【】\n]+/).length,
      });
    }
  });

  wordFreq.forEach((data, word) => {
    if (data.count >= 2) {
      const category: HotKeyword['category'] = data.inTitle && data.inContent
        ? 'general'
        : data.inTitle
        ? 'title'
        : 'content';
      
      const score = Math.min(100, data.count * 20 + (data.inTitle ? 30 : 0));
      
      keywords.push({
        word,
        score,
        category,
      });
    }
  });

  return keywords.sort((a, b) => b.score - a.score).slice(0, 10);
}

function extractTrafficWords(text: string): TrafficWord[] {
  const found: TrafficWord[] = [];
  
  popularTrafficWords.forEach((tw) => {
    if (text.includes(tw.word)) {
      found.push(tw);
    }
  });

  return found;
}

function detectForbiddenWords(text: string): ForbiddenWord[] {
  const found: ForbiddenWord[] = [];
  
  forbiddenWordList.forEach((fw) => {
    const regex = new RegExp(fw.word, 'gi');
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      found.push({
        word: fw.word,
        level: fw.level,
        suggestion: fw.suggestion,
        position: {
          start: match.index,
          end: match.index + fw.word.length,
        },
      });
    }
  });

  return found;
}

function calculateReadabilityScore(content: string): number {
  const avgSentenceLength = content.length / Math.max(1, content.split(/[。！？\n]+/).length);
  const hasEmoji = /[\u{1F300}-\u{1F9FF}]/u.test(content);
  const hasHashtags = /#[\u4e00-\u9fa5a-zA-Z0-9]+/g.test(content);
  const paragraphCount = content.split(/\n\n+/).length;

  let score = 60;

  if (avgSentenceLength < 20) score += 10;
  else if (avgSentenceLength > 40) score -= 10;

  if (hasEmoji) score += 10;
  if (hasHashtags) score += 10;
  if (paragraphCount > 1) score += 10;

  return Math.min(100, Math.max(0, score));
}

function calculateEngagementScore(title: string, content: string): number {
  const hasQuestion = title.includes('?') || title.includes('？') || content.includes('?') || content.includes('？');
  const hasCallToAction = content.includes('收藏') || content.includes('点赞') || content.includes('关注') || content.includes('评论');
  const hasEmoji = /[\u{1F300}-\u{1F9FF}]/u.test(title);
  const titleLength = title.length;

  let score = 50;

  if (hasQuestion) score += 15;
  if (hasCallToAction) score += 15;
  if (hasEmoji) score += 10;
  if (titleLength >= 10 && titleLength <= 20) score += 10;
  else if (titleLength > 20) score -= 5;

  return Math.min(100, Math.max(0, score));
}

function calculateSEOScore(title: string, content: string, trafficWords: TrafficWord[]): number {
  const titleLength = title.length;
  const hasKeywordsInTitle = trafficWords.some((tw) => title.includes(tw.word));
  const hasKeywordsInContent = trafficWords.length > 0;
  const contentLength = content.length;
  const hasHashtags = /#[\u4e00-\u9fa5a-zA-Z0-9]+/g.test(content);
  const hashtagCount = (content.match(/#[\u4e00-\u9fa5a-zA-Z0-9]+/g) || []).length;

  let score = 50;

  if (titleLength >= 10 && titleLength <= 20) score += 15;
  else if (titleLength < 5) score -= 10;

  if (hasKeywordsInTitle) score += 15;
  if (hasKeywordsInContent) score += 10;
  if (contentLength >= 100 && contentLength <= 500) score += 10;
  if (hasHashtags && hashtagCount >= 3 && hashtagCount <= 8) score += 10;

  return Math.min(100, Math.max(0, score));
}

function generateSuggestions(
  title: string,
  content: string,
  forbiddenWords: ForbiddenWord[],
  trafficWords: TrafficWord[],
  readabilityScore: number,
  engagementScore: number,
  seoScore: number
): AnalysisSuggestion[] {
  const suggestions: AnalysisSuggestion[] = [];
  let idCounter = 0;

  if (readabilityScore < 60) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'improvement',
      title: '可读性有待提升',
      description: '建议使用更短的句子、更多的段落分隔，让内容更易阅读。',
      priority: 'medium',
    });
  }

  if (engagementScore < 60) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'improvement',
      title: '互动性可以增强',
      description: '建议在内容中加入互动引导，如"你们觉得呢？"、"欢迎评论区交流"等，提升用户参与感。',
      priority: 'medium',
    });
  }

  if (seoScore < 60) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'improvement',
      title: 'SEO优化空间',
      description: '建议在标题中包含关键词，内容中合理使用话题标签，提升笔记曝光率。',
      priority: 'medium',
    });
  }

  if (forbiddenWords.length > 0) {
    const highRisk = forbiddenWords.filter((w) => w.level === 'high');
    if (highRisk.length > 0) {
      suggestions.push({
        id: `suggestion-${idCounter++}`,
        type: 'warning',
        title: '检测到敏感词汇',
        description: `发现${highRisk.length}个高风险敏感词：${highRisk.map((w) => w.word).join('、')}。建议：${highRisk[0].suggestion}`,
        priority: 'high',
      });
    }
  }

  if (title.length < 8) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'improvement',
      title: '标题过短',
      description: '建议标题长度控制在10-20个字符，更有利于SEO和点击率。',
      priority: 'medium',
    });
  }

  if (!/[\u{1F300}-\u{1F9FF}]/u.test(title) && !/[\u{1F300}-\u{1F9FF}]/u.test(content)) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'tip',
      title: '缺少表情符号',
      description: '适当使用表情符号可以让内容更生动，提升互动率。',
      priority: 'low',
    });
  }

  if (trafficWords.length < 2) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'improvement',
      title: '缺少热门关键词',
      description: '建议在标题或内容中加入一些热门关键词，如"干货"、"推荐"、"教程"等，提升曝光率。',
      priority: 'medium',
    });
  }

  const hashtagCount = (content.match(/#[\u4e00-\u9fa5a-zA-Z0-9]+/g) || []).length;
  if (hashtagCount < 3) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'tip',
      title: '话题标签不足',
      description: `当前只有${hashtagCount}个话题标签，建议添加3-8个精准话题标签，提升笔记曝光。`,
      priority: 'low',
    });
  }

  if (content.length < 80) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'improvement',
      title: '内容过短',
      description: '建议内容长度在100-500字左右，详细的内容更容易获得推荐。',
      priority: 'medium',
    });
  }

  if (!content.includes('收藏') && !content.includes('点赞') && !content.includes('关注')) {
    suggestions.push({
      id: `suggestion-${idCounter++}`,
      type: 'tip',
      title: '缺少互动引导',
      description: '适当加入"记得收藏"、"喜欢请点赞"等引导语，可以提升互动率。',
      priority: 'low',
    });
  }

  return suggestions;
}
