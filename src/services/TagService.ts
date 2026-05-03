export interface GeneratedTag {
  tag: string;
  type: 'hot' | 'related' | 'category';
  popularity: number;
}

const categoryTags: Record<string, string[]> = {
  美食: ['#美食', '#美食探店', '#美食分享', '#吃货日常', '#今天吃什么', '#做饭', '#厨艺', '#美食推荐'],
  穿搭: ['#穿搭', '#每日穿搭', '#时尚穿搭', '#日常穿搭', '#穿搭分享', '#穿搭技巧', '#ootd', '#搭配'],
  美妆: ['#美妆', '#化妆教程', '#美妆分享', '#护肤', '#化妆品', '#口红', '#眼影', '#底妆'],
  旅行: ['#旅行', '#旅行日记', '#旅行推荐', '#旅游攻略', '#旅行打卡', '#旅行碎片', '#旅游', '#旅行记录'],
  家居: ['#家居', '#家居好物', '#家居装饰', '#租房改造', '#家居设计', '#收纳', '#生活好物', '#居家好物'],
  健身: ['#健身', '#健身打卡', '#健身日常', '#运动', '#减肥', '#减脂', '#塑形', '#健身日记'],
  学习: ['#学习', '#学习打卡', '#学习日常', '#考研', '#备考', '#自律', '#学习方法', '#知识分享'],
  护肤: ['#护肤', '#护肤分享', '#护肤小知识', '#皮肤护理', '#护肤品', '#护肤日常', '#护肤步骤', '#护肤技巧'],
  数码: ['#数码', '#数码好物', '#数码产品', '#科技数码', '#手机', '#电脑', '#相机', '#电子产品'],
  宠物: ['#宠物', '#宠物日常', '#萌宠', '#宠物分享', '#狗狗', '#猫咪', '#萌宠日常', '#宠物日记'],
  亲子: ['#亲子', '#亲子时光', '#亲子互动', '#育儿', '#宝宝', '#宝妈', '#亲子日常', '#带娃'],
  情侣: ['#情侣', '#情侣日常', '#恋爱', '#恋爱日常', '#情侣穿搭', '#情侣照', '#小情侣', '#恋爱日记'],
};

const hotTags = [
  '#小红书', '#小红书爆款', '#热门推荐', '#热门话题', '#爆款', '#流量密码', '#新手博主', '#博主', '#内容创作者', '#笔记灵感', '#创作灵感',
  '#干货', '#干货分享', '#实用分享', '#好物推荐', '#好物分享', '#日常', '#我的日常', '#生活', '#生活碎片', '#记录生活',
  '#分享', '#经验分享', '#心得分享', '#心得体会', '#真实感受', '#体验分享', '#测评', '#真实测评', '#使用感受',
  '#推荐', '#好物推荐', '#良心推荐', '#真心推荐', '#必入', '#必买', '#绝绝子', '#YYDS', '#宝藏', '#神仙',
  '#平价', '#学生党', '#性价比', '#平价好物', '#贫民窟女孩', '#省钱', '#便宜', '#划算',
  '#新手', '#入门', '#小白', '#新手必看', '#入门指南', '#教程', '#教程分享', '#步骤', '#方法',
  '#美丽', '#变美', '#变美小技巧', '#颜值', '#气质', '#自信', '#精致', '#精致女孩', '#优雅',
  '#健康', '#养生', '#健康生活', '#健康饮食', '#运动', '#锻炼', '#自律', '#好习惯',
];

export function generateTags(title: string, content: string, count: number = 8): GeneratedTag[] {
  const tags: GeneratedTag[] = [];
  const fullText = `${title} ${content}`.toLowerCase();

  const addedTags = new Set<string>();

  for (const [category, categoryTagList] of Object.entries(categoryTags)) {
    if (fullText.includes(category.toLowerCase())) {
      categoryTagList.slice(0, 3).forEach((tag) => {
        if (!addedTags.has(tag)) {
          tags.push({
            tag,
            type: 'category',
            popularity: 80,
          });
          addedTags.add(tag);
        }
      });
    }
  }

  hotTags.forEach((tag) => {
    if (!addedTags.has(tag)) {
      tags.push({
        tag,
        type: 'hot',
        popularity: 70 + Math.floor(Math.random() * 30),
      });
      addedTags.add(tag);
    }
  });

  const textWords = fullText.split(/[\s，。！？、；：""''（）【】\n#]+/).filter((w) => w.length >= 2);
  const wordFreq: Map<string, number> = new Map();

  textWords.forEach((word) => {
    if (word.length >= 2 && word.length <= 6) {
      wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
    }
  });

  const sortedWords = Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  sortedWords.forEach(([word, freq]) => {
    const tag = `#${word}`;
    if (!addedTags.has(tag)) {
      tags.push({
        tag,
        type: 'related',
        popularity: 50 + freq * 10,
      });
      addedTags.add(tag);
    }
  });

  return tags.sort((a, b) => b.popularity - a.popularity).slice(0, count);
}

export function formatTagsForDisplay(tags: GeneratedTag[]): string {
  return tags.map((t) => t.tag).join(' ');
}

export function formatTagsForCopy(tags: GeneratedTag[]): string {
  return tags.map((t) => t.tag).join(' ');
}
