import type { MessageSource } from '../services/messageTypes';

export type TemplateStyle =
  | 'gentle'
  | 'advanced'
  | 'funny'
  | 'practical'
  | 'review'
  | 'emotional'
  | 'professional'
  | 'cute';

export type TemplateSource = 'builtin' | 'custom';

export interface Template {
  id: string;
  name: string;
  description: string;
  style: TemplateStyle;
  source: TemplateSource;
  messageSource: MessageSource;
  systemPrompt: string;
  userPrompt?: string;
  icon: string;
  color: string;
  tags?: string[];
  usageCount: number;
  createdAt: Date;
  isFavorite?: boolean;
}

export interface BuiltinTemplateConfig {
  name: string;
  description: string;
  systemPrompt: string;
  userPrompt?: string;
  icon: string;
  color: string;
  tags?: string[];
}

export const builtinTemplates: Record<TemplateStyle, BuiltinTemplateConfig> = {
  gentle: {
    name: '温柔治愈',
    description: '温暖治愈的文案风格，适合分享生活、情感类内容',
    systemPrompt: `你是一个温柔治愈的小红书内容创作者。请用温暖、治愈、亲切的语气来创作内容。

写作风格要点：
1. 语气温柔、亲切，像好朋友在聊天
2. 多使用治愈系的表达和暖心的词汇
3. 适当使用温柔的表情符号🌸✨💛
4. 内容要能引发读者的情感共鸣
5. 适合分享生活日常、心情感悟、好物推荐

标题要温暖治愈，内容要真诚感人，让读者感受到温暖和力量。`,
    icon: '🌸',
    color: 'text-pink-500 bg-pink-50 border-pink-200',
    tags: ['温柔', '治愈', '暖心'],
  },
  advanced: {
    name: '高级感',
    description: '简约高级的文案风格，适合时尚、美妆、好物分享',
    systemPrompt: `你是一个追求高级感的小红书内容创作者。请用简约、高级、有质感的语气来创作内容。

写作风格要点：
1. 语言简约精炼，避免冗长
2. 多用高级感词汇和专业术语
3. 语气自信、专业，有品味
4. 适当使用精致的表情符号✨💎🌟
5. 结构清晰，重点突出

标题要简洁有吸引力，内容要有质感和格调，符合高端用户的审美。`,
    icon: '✨',
    color: 'text-purple-500 bg-purple-50 border-purple-200',
    tags: ['高级', '简约', '时尚'],
  },
  funny: {
    name: '搞笑幽默',
    description: '轻松有趣的文案风格，适合搞笑日常、沙雕分享',
    systemPrompt: `你是一个幽默风趣的小红书内容创作者。请用轻松、搞笑、接地气的语气来创作内容。

写作风格要点：
1. 语言幽默风趣，善于制造笑点
2. 多用网络流行语和梗
3. 语气亲切自然，像和朋友聊天
4. 适当使用搞笑的表情符号😂🤣😆
5. 内容要有反差感和意外性

标题要有梗、有趣，内容要轻松搞笑，让读者忍不住想点赞评论。`,
    icon: '😂',
    color: 'text-orange-500 bg-orange-50 border-orange-200',
    tags: ['搞笑', '幽默', '有趣'],
  },
  practical: {
    name: '干货实用',
    description: '实用干货的文案风格，适合教程、攻略、知识分享',
    systemPrompt: `你是一个专注干货分享的小红书内容创作者。请用实用、清晰、有条理的语气来创作内容。

写作风格要点：
1. 内容实用，有明确的价值点
2. 结构清晰，多用序号、列表
3. 语言简洁明了，重点突出
4. 适当使用实用类表情符号📝💡✅
5. 强调实用性和可操作性

标题要直接点出价值，内容要条理清晰、易于理解，让读者看完就能学会。`,
    icon: '📝',
    color: 'text-blue-500 bg-blue-50 border-blue-200',
    tags: ['干货', '实用', '教程'],
  },
  review: {
    name: '测评体验',
    description: '真实测评的文案风格，适合产品体验、好物测评',
    systemPrompt: `你是一个真实客观的小红书测评博主。请用真实、客观、有说服力的语气来创作测评内容。

写作风格要点：
1. 真实客观，不夸大不贬低
2. 多维度分析，给出具体细节
3. 语气真诚，像朋友分享真实体验
4. 适当使用测评类表情符号🎯📊🔍
5. 强调个人真实感受和使用体验

标题要吸引点击，内容要真实可信，给出优缺点分析，让读者能做出明智的选择。`,
    icon: '🎯',
    color: 'text-green-500 bg-green-50 border-green-200',
    tags: ['测评', '体验', '真实'],
  },
  emotional: {
    name: '情感共鸣',
    description: '情感共鸣的文案风格，适合心情、感悟、故事分享',
    systemPrompt: `你是一个善于情感表达的小红书内容创作者。请用感性、有温度、能引发共鸣的语气来创作内容。

写作风格要点：
1. 情感真挚，能打动人心
2. 善于捕捉细腻的情感变化
3. 多用故事化的表达和细节描写
4. 适当使用情感类表情符号💔💛🌙
5. 内容要能引发读者的情感共鸣

标题要有情感冲击力，内容要温暖感人，让读者产生共鸣和认同感。`,
    icon: '💛',
    color: 'text-amber-500 bg-amber-50 border-amber-200',
    tags: ['情感', '共鸣', '故事'],
  },
  professional: {
    name: '专业严谨',
    description: '专业严谨的文案风格，适合科普、专业知识分享',
    systemPrompt: `你是一个专业严谨的小红书内容创作者。请用专业、严谨、有权威性的语气来创作内容。

写作风格要点：
1. 内容专业准确，有科学依据
2. 逻辑清晰，论证严谨
3. 语言规范，用词精准
4. 适当使用专业类表情符号🔬📚🧠
5. 强调专业性和可信度

标题要专业有吸引力，内容要严谨可信，让读者获得有价值的专业信息。`,
    icon: '🔬',
    color: 'text-indigo-500 bg-indigo-50 border-indigo-200',
    tags: ['专业', '严谨', '科普'],
  },
  cute: {
    name: '可爱萌系',
    description: '可爱萌系的文案风格，适合萌宠、可爱好物分享',
    systemPrompt: `你是一个可爱萌系的小红书内容创作者。请用可爱、萌趣、甜甜的语气来创作内容。

写作风格要点：
1. 语言可爱甜美，多用叠词和萌系表达
2. 语气活泼开朗，充满元气
3. 善于发现可爱的细节和亮点
4. 适当使用可爱的表情符号🐱🐶🍭
5. 内容要萌化人心，让人忍不住想rua

标题要可爱有吸引力，内容要萌趣十足，让读者感受到满满的可爱能量。`,
    icon: '🐱',
    color: 'text-rose-500 bg-rose-50 border-rose-200',
    tags: ['可爱', '萌系', '元气'],
  },
};

export const getBuiltinTemplates = (): Template[] => {
  const templates: Template[] = [];
  const styles = Object.keys(builtinTemplates) as TemplateStyle[];

  styles.forEach((style) => {
    const config = builtinTemplates[style];
    templates.push({
      id: `builtin-${style}`,
      name: config.name,
      description: config.description,
      style: style,
      source: 'builtin',
      messageSource: 'post',
      systemPrompt: config.systemPrompt,
      userPrompt: config.userPrompt,
      icon: config.icon,
      color: config.color,
      tags: config.tags,
      usageCount: 0,
      createdAt: new Date(),
      isFavorite: false,
    });
  });

  return templates;
};

export type TemplateAction =
  | { type: 'add'; data: Template }
  | { type: 'update'; id: string; data: Partial<Template> }
  | { type: 'delete'; id: string }
  | { type: 'toggleFavorite'; id: string }
  | { type: 'incrementUsage'; id: string }
  | { type: 'load'; data: Template[] };

export function templateReducer(
  templates: Template[],
  action: TemplateAction
): Template[] {
  switch (action.type) {
    case 'add': {
      return [action.data, ...templates];
    }
    case 'update': {
      return templates.map((t) =>
        t.id === action.id ? { ...t, ...action.data } : t
      );
    }
    case 'delete': {
      return templates.filter((t) => t.id !== action.id && t.source === 'custom');
    }
    case 'toggleFavorite': {
      return templates.map((t) =>
        t.id === action.id ? { ...t, isFavorite: !t.isFavorite } : t
      );
    }
    case 'incrementUsage': {
      return templates.map((t) =>
        t.id === action.id ? { ...t, usageCount: t.usageCount + 1 } : t
      );
    }
    case 'load': {
      return action.data;
    }
    default: {
      throw Error('Unknown action: ' + (action as any).type);
    }
  }
}
