export interface BookOverview {
  code: string
  testament: 'OT' | 'NT'
  group: string
  nameZh: string
  nameEn: string
  chapters: number
  theme: string
  keyVerse: string
  keyChapter: number
  keyVerseNum: number
}

export const BIBLE_OVERVIEW: BookOverview[] = [
  // ── 旧约 39 卷 ──
  { code: 'GEN', testament: 'OT', group: '摩西五经', nameZh: '创世记', nameEn: 'Genesis', chapters: 50, theme: '万有创造、人堕落与救赎之约的起头（亚伯拉罕、以撒、雅各、约瑟）。', keyVerse: '创 1:1', keyChapter: 1, keyVerseNum: 1 },
  { code: 'EXO', testament: 'OT', group: '摩西五经', nameZh: '出埃及记', nameEn: 'Exodus', chapters: 40, theme: '羔羊宝血救赎、出埃及、西奈立约与会幕同在。', keyVerse: '出 12:13', keyChapter: 12, keyVerseNum: 13 },
  { code: 'LEV', testament: 'OT', group: '摩西五经', nameZh: '利未记', nameEn: 'Leviticus', chapters: 27, theme: '圣洁之神的献祭制度与“你们要圣洁，因为我是圣洁的”。', keyVerse: '利 19:2', keyChapter: 19, keyVerseNum: 2 },
  { code: 'NUM', testament: 'OT', group: '摩西五经', nameZh: '民数记', nameEn: 'Numbers', chapters: 36, theme: '旷野三十八年试炼、人的不信与神不离不弃的信实。', keyVerse: '民 6:24–26', keyChapter: 6, keyVerseNum: 24 },
  { code: 'DEU', testament: 'OT', group: '摩西五经', nameZh: '申命记', nameEn: 'Deuteronomy', chapters: 34, theme: '摩西临别重申圣约：尽心、尽性、尽力爱耶和华你的神。', keyVerse: '申 6:4–5', keyChapter: 6, keyVerseNum: 4 },

  { code: 'JOS', testament: 'OT', group: '历史书', nameZh: '约书亚记', nameEn: 'Joshua', chapters: 24, theme: '刚强壮胆进入应许之地，见证神的应许一句不落空。', keyVerse: '书 1:9', keyChapter: 1, keyVerseNum: 9 },
  { code: 'JDG', testament: 'OT', group: '历史书', nameZh: '士师记', nameEn: 'Judges', chapters: 21, theme: '“任意而行”的循环堕落，彰显人类急需公义君王。', keyVerse: '士 21:25', keyChapter: 21, keyVerseNum: 25 },
  { code: 'RUT', testament: 'OT', group: '历史书', nameZh: '路得记', nameEn: 'Ruth', chapters: 4, theme: '波阿斯赎回外邦女子路得，预表基督至近的救赎主。', keyVerse: '得 1:16', keyChapter: 1, keyVerseNum: 16 },
  { code: '1SA', testament: 'OT', group: '历史书', nameZh: '撒母耳记上', nameEn: '1 Samuel', chapters: 31, theme: '从士师走向君王，扫罗失位与合神心意的大卫兴起。', keyVerse: '撒上 16:7', keyChapter: 16, keyVerseNum: 7 },
  { code: '2SA', testament: 'OT', group: '历史书', nameZh: '撒母耳记下', nameEn: '2 Samuel', chapters: 24, theme: '大卫之约（7 章）：永恒国度与宝座应许。', keyVerse: '撒下 7:16', keyChapter: 7, keyVerseNum: 16 },
  { code: '1KI', testament: 'OT', group: '历史书', nameZh: '列王纪上', nameEn: '1 Kings', chapters: 22, theme: '所罗门建殿、王国分裂与先知以利亚迦密山见证。', keyVerse: '王上 18:21', keyChapter: 18, keyVerseNum: 21 },
  { code: '2KI', testament: 'OT', group: '历史书', nameZh: '列王纪下', nameEn: '2 Kings', chapters: 25, theme: '以利沙事工、南北二国相继被掳与圣约信实。', keyVerse: '王下 23:25', keyChapter: 23, keyVerseNum: 25 },
  { code: '1CH', testament: 'OT', group: '历史书', nameZh: '历代志上', nameEn: '1 Chronicles', chapters: 29, theme: '从亚当到大卫家谱，聚焦圣殿敬拜与大卫之约。', keyVerse: '代上 16:34', keyChapter: 16, keyVerseNum: 34 },
  { code: '2CH', testament: 'OT', group: '历史书', nameZh: '历代志下', nameEn: '2 Chronicles', chapters: 36, theme: '所罗门圣殿与犹大诸王复兴，以归回重建圣殿收尾。', keyVerse: '代下 7:14', keyChapter: 7, keyVerseNum: 14 },
  { code: 'EZR', testament: 'OT', group: '历史书', nameZh: '以斯拉记', nameEn: 'Ezra', chapters: 10, theme: '百姓归回重建第二圣殿，以斯拉立志考究遵行律法。', keyVerse: '斯 7:10', keyChapter: 7, keyVerseNum: 10 },
  { code: 'NEH', testament: 'OT', group: '历史书', nameZh: '尼希米记', nameEn: 'Nehemiah', chapters: 13, theme: '52 天重修耶路撒冷城墙与宣读律法的属灵复兴。', keyVerse: '尼 8:10', keyChapter: 8, keyVerseNum: 10 },
  { code: 'EST', testament: 'OT', group: '历史书', nameZh: '以斯帖记', nameEn: 'Esther', chapters: 10, theme: '“焉知你得了王后的位分不是为现今的机会吗？”——神隐藏的护理。', keyVerse: '斯 4:14', keyChapter: 4, keyVerseNum: 14 },

  { code: 'JOB', testament: 'OT', group: '诗歌智慧书', nameZh: '约伯记', nameEn: 'Job', chapters: 42, theme: '义人受苦的奥秘、在苦难中认识创造主的威严与慈爱。', keyVerse: '伯 19:25', keyChapter: 19, keyVerseNum: 25 },
  { code: 'PSA', testament: 'OT', group: '诗歌智慧书', nameZh: '诗篇', nameEn: 'Psalms', chapters: 150, theme: '神子民千古祈祷与赞美诗集，涵盖哀歌、感恩与弥赛亚诗。', keyVerse: '诗 23:1', keyChapter: 23, keyVerseNum: 1 },
  { code: 'PRO', testament: 'OT', group: '诗歌智慧书', nameZh: '箴言', nameEn: 'Proverbs', chapters: 31, theme: '敬畏耶和华是知识的开端——日常处世的天国智慧。', keyVerse: '箴 3:5–6', keyChapter: 3, keyVerseNum: 5 },
  { code: 'ECC', testament: 'OT', group: '诗歌智慧书', nameZh: '传道书', nameEn: 'Ecclesiastes', chapters: 12, theme: '“日光之下”一切虚空，唯有敬畏神、谨守诫命是人生本分。', keyVerse: '传 12:13', keyChapter: 12, keyVerseNum: 13 },
  { code: 'SNG', testament: 'OT', group: '诗歌智慧书', nameZh: '雅歌', nameEn: 'Song of Solomon', chapters: 8, theme: '歌颂神所赐纯洁热烈的婚姻之爱，也映照基督爱教会。', keyVerse: '歌 8:7', keyChapter: 8, keyVerseNum: 7 },

  { code: 'ISA', testament: 'OT', group: '大先知书', nameZh: '以赛亚书', nameEn: 'Isaiah', chapters: 66, theme: '“旧约中的福音书”：童女生子、受苦仆人（53 章）与新天新地。', keyVerse: '赛 53:5', keyChapter: 53, keyVerseNum: 5 },
  { code: 'JER', testament: 'OT', group: '大先知书', nameZh: '耶利米书', nameEn: 'Jeremiah', chapters: 52, theme: '流泪先知的忠告与“写在心上的新约”（31:31–34）。', keyVerse: '耶 29:11', keyChapter: 29, keyVerseNum: 11 },
  { code: 'LAM', testament: 'OT', group: '大先知书', nameZh: '耶利米哀歌', nameEn: 'Lamentations', chapters: 5, theme: '圣城倾覆哀歌中的至美盼望：“每早晨这都是新的”。', keyVerse: '哀 3:22–23', keyChapter: 3, keyVerseNum: 22 },
  { code: 'EZK', testament: 'OT', group: '大先知书', nameZh: '以西结书', nameEn: 'Ezekiel', chapters: 48, theme: '赐下新心新灵、枯骨复苏与生命水江河从圣殿涌流。', keyVerse: '结 36:26', keyChapter: 36, keyVerseNum: 26 },
  { code: 'DAN', testament: 'OT', group: '大先知书', nameZh: '但以理书', nameEn: 'Daniel', chapters: 12, theme: '异邦中的忠贞见证、至高者在人的国中掌权与人子荣耀国度。', keyVerse: '但 7:13–14', keyChapter: 7, keyVerseNum: 13 },

  { code: 'HOS', testament: 'OT', group: '小先知书', nameZh: '何西阿书', nameEn: 'Hosea', chapters: 14, theme: '神不离不弃的婚姻之爱，赎回背叛却仍深爱的子民。', keyVerse: '何 6:6', keyChapter: 6, keyVerseNum: 6 },
  { code: 'JOL', testament: 'OT', group: '小先知书', nameZh: '约珥书', nameEn: 'Joel', chapters: 3, theme: '“撕裂心肠不撕裂衣服”，圣灵浇灌凡有血气的应许。', keyVerse: '珥 2:28', keyChapter: 2, keyVerseNum: 28 },
  { code: 'AMO', testament: 'OT', group: '小先知书', nameZh: '阿摩司书', nameEn: 'Amos', chapters: 9, theme: '“惟愿公平如大水滚滚，使公义如江河滔滔。”', keyVerse: '摩 5:24', keyChapter: 5, keyVerseNum: 24 },
  { code: 'OBA', testament: 'OT', group: '小先知书', nameZh: '俄巴底亚书', nameEn: 'Obadiah', chapters: 1, theme: '旧约最短之书：骄傲必降卑，国度终归耶和华。', keyVerse: '俄 1:21', keyChapter: 1, keyVerseNum: 21 },
  { code: 'JON', testament: 'OT', group: '小先知书', nameZh: '约拿书', nameEn: 'Jonah', chapters: 4, theme: '神对尼尼微外邦城邑广大的怜悯，救恩出于耶和华。', keyVerse: '拿 2:9', keyChapter: 2, keyVerseNum: 9 },
  { code: 'MIC', testament: 'OT', group: '小先知书', nameZh: '弥迦书', nameEn: 'Micah', chapters: 7, theme: '伯利恒降生君王之预言，以及“行公义、好怜悯、存谦卑的心”。', keyVerse: '弥 6:8', keyChapter: 6, keyVerseNum: 8 },
  { code: 'NAM', testament: 'OT', group: '小先知书', nameZh: '那鸿书', nameEn: 'Nahum', chapters: 3, theme: '神是公义报应的主，也是患难之日投靠祂之人的保障。', keyVerse: '鸿 1:7', keyChapter: 1, keyVerseNum: 7 },
  { code: 'HAB', testament: 'OT', group: '小先知书', nameZh: '哈巴谷书', nameEn: 'Habakkuk', chapters: 3, theme: '“惟义人因信得生”，在荒年仍因救我的神欢欣喜乐。', keyVerse: '哈 2:4', keyChapter: 2, keyVerseNum: 4 },
  { code: 'ZEP', testament: 'OT', group: '小先知书', nameZh: '西番雅书', nameEn: 'Zephaniah', chapters: 3, theme: '耶和华的日子之后，神因余民“欢欣喜乐、默然爱你”。', keyVerse: '番 3:17', keyChapter: 3, keyVerseNum: 17 },
  { code: 'HAG', testament: 'OT', group: '小先知书', nameZh: '哈该书', nameEn: 'Haggai', chapters: 2, theme: '省察优先次序重建圣殿：“这殿后来的荣耀必大过先前的”。', keyVerse: '该 2:9', keyChapter: 2, keyVerseNum: 9 },
  { code: 'ZEC', testament: 'OT', group: '小先知书', nameZh: '撒迦利亚书', nameEn: 'Zechariah', chapters: 14, theme: '“不是倚靠势力乃是倚靠我的灵”、骑驴驹之王与洗罪泉源。', keyVerse: '亚 4:6', keyChapter: 4, keyVerseNum: 6 },
  { code: 'MAL', testament: 'OT', group: '小先知书', nameZh: '玛拉基书', nameEn: 'Malachi', chapters: 4, theme: '“我曾爱你们”、公义日头带着医治光线升起、父子心意转向。', keyVerse: '玛 4:2', keyChapter: 4, keyVerseNum: 2 },

  // ── 新约 27 卷 ──
  { code: 'MAT', testament: 'NT', group: '福音书', nameZh: '马太福音', nameEn: 'Matthew', chapters: 28, theme: '耶稣是应验旧约的大卫子孙、天国君王与以马内利。', keyVerse: '太 28:19–20', keyChapter: 28, keyVerseNum: 19 },
  { code: 'MRK', testament: 'NT', group: '福音书', nameZh: '马可福音', nameEn: 'Mark', chapters: 16, theme: '行动迅速的受苦仆人：“人子来，乃是要服事人，并舍命作赎价。”', keyVerse: '可 10:45', keyChapter: 10, keyVerseNum: 45 },
  { code: 'LUK', testament: 'NT', group: '福音书', nameZh: '路加福音', nameEn: 'Luke', chapters: 24, theme: '满有怜悯的人子：“人子来，为要寻找拯救失丧的人。”', keyVerse: '路 19:10', keyChapter: 19, keyVerseNum: 10 },
  { code: 'JHN', testament: 'NT', group: '福音书', nameZh: '约翰福音', nameEn: 'John', chapters: 21, theme: '道成肉身的神子，叫信的人因祂的名得永生。', keyVerse: '约 3:16', keyChapter: 3, keyVerseNum: 16 },

  { code: 'ACT', testament: 'NT', group: '教会历史', nameZh: '使徒行传', nameEn: 'Acts', chapters: 28, theme: '五旬节圣灵降临，福音从耶路撒冷一直传到地极。', keyVerse: '徒 1:8', keyChapter: 1, keyVerseNum: 8 },

  { code: 'ROM', testament: 'NT', group: '保罗书信', nameZh: '罗马书', nameEn: 'Romans', chapters: 16, theme: '最完整的福音系统论述：因信称义、圣灵自由与献上活祭。', keyVerse: '罗 1:16', keyChapter: 1, keyVerseNum: 16 },
  { code: '1CO', testament: 'NT', group: '保罗书信', nameZh: '哥林多前书', nameEn: '1 Corinthians', chapters: 16, theme: '以十字架智慧与爱（13 章）更新教会的合一与圣洁。', keyVerse: '林前 13:13', keyChapter: 13, keyVerseNum: 13 },
  { code: '2CO', testament: 'NT', group: '保罗书信', nameZh: '哥林多后书', nameEn: '2 Corinthians', chapters: 13, theme: '“我的恩典够你用的”——软弱中显出基督的大能。', keyVerse: '林后 12:9', keyChapter: 12, keyVerseNum: 9 },
  { code: 'GAL', testament: 'NT', group: '保罗书信', nameZh: '加拉太书', nameEn: 'Galatians', chapters: 6, theme: '捍卫纯粹福音自由：称义唯独因信基督，不靠律法行为。', keyVerse: '加 2:20', keyChapter: 2, keyVerseNum: 20 },
  { code: 'EPH', testament: 'NT', group: '保罗书信', nameZh: '以弗所书', nameEn: 'Ephesians', chapters: 6, theme: '在基督里的属灵丰盛、教会合一与穿戴神全副军装。', keyVerse: '弗 2:8–9', keyChapter: 2, keyVerseNum: 8 },
  { code: 'PHP', testament: 'NT', group: '保罗书信', nameZh: '腓立比书', nameEn: 'Philippians', chapters: 4, theme: '在基督里喜乐的书信：“我靠着那加给我力量的，凡事都能做。”', keyVerse: '腓 4:13', keyChapter: 4, keyVerseNum: 13 },
  { code: 'COL', testament: 'NT', group: '保罗书信', nameZh: '歌罗西书', nameEn: 'Colossians', chapters: 4, theme: '基督至高无上：神本性一切的丰盛都有形有体地居住在祂里面。', keyVerse: '西 1:17', keyChapter: 1, keyVerseNum: 17 },
  { code: '1TH', testament: 'NT', group: '保罗书信', nameZh: '帖撒罗尼迦前书', nameEn: '1 Thessalonians', chapters: 5, theme: '在盼望主再来的喜乐中彼此安慰、常常喜乐、不住祷告。', keyVerse: '帖前 5:16–18', keyChapter: 5, keyVerseNum: 16 },
  { code: '2TH', testament: 'NT', group: '保罗书信', nameZh: '帖撒罗尼迦后书', nameEn: '2 Thessalonians', chapters: 3, theme: '端正看待主再来的日子，站立得稳、殷勤行善。', keyVerse: '帖后 3:3', keyChapter: 3, keyVerseNum: 3 },
  { code: '1TI', testament: 'NT', group: '保罗书信', nameZh: '提摩太前书', nameEn: '1 Timothy', chapters: 6, theme: '教导年轻牧者如何牧养神的家、持守纯正信仰。', keyVerse: '提前 4:12', keyChapter: 4, keyVerseNum: 12 },
  { code: '2TI', testament: 'NT', group: '保罗书信', nameZh: '提摩太后书', nameEn: '2 Timothy', chapters: 4, theme: '保罗遗言：圣经都是神所默示的，务要传道、打那美好的仗。', keyVerse: '提后 3:16', keyChapter: 3, keyVerseNum: 16 },
  { code: 'TIT', testament: 'NT', group: '保罗书信', nameZh: '提多书', nameEn: 'Titus', chapters: 3, theme: '纯正教义必结出正派美善的日常好行为。', keyVerse: '多 2:11', keyChapter: 2, keyVerseNum: 11 },
  { code: 'PHM', testament: 'NT', group: '保罗书信', nameZh: '腓利门书', nameEn: 'Philemon', chapters: 1, theme: '福音在基督里化解主仆隔阂，彼此接纳如亲弟兄。', keyVerse: '门 1:16', keyChapter: 1, keyVerseNum: 16 },

  { code: 'HEB', testament: 'NT', group: '普通书信', nameZh: '希伯来书', nameEn: 'Hebrews', chapters: 13, theme: '基督超越天使、摩西与旧祭，是永远的大祭司与信心创始成终者。', keyVerse: '来 12:2', keyChapter: 12, keyVerseNum: 2 },
  { code: 'JAS', testament: 'NT', group: '普通书信', nameZh: '雅各书', nameEn: 'James', chapters: 5, theme: '真信心必然在言行、忍耐与怜悯中结出果子。', keyVerse: '雅 1:22', keyChapter: 1, keyVerseNum: 22 },
  { code: '1PE', testament: 'NT', group: '普通书信', nameZh: '彼得前书', nameEn: '1 Peter', chapters: 5, theme: '在苦难试炼中持守“活泼的盼望”，作有君尊的祭司。', keyVerse: '彼前 2:9', keyChapter: 2, keyVerseNum: 9 },
  { code: '2PE', testament: 'NT', group: '普通书信', nameZh: '彼得后书', nameEn: '2 Peter', chapters: 3, theme: '防备假师傅，在救主耶稣的恩典和知识上有长进。', keyVerse: '彼后 3:18', keyChapter: 3, keyVerseNum: 18 },
  { code: '1JN', testament: 'NT', group: '普通书信', nameZh: '约翰一书', nameEn: '1 John', chapters: 5, theme: '神就是爱；借着彼此相爱与遵行真理拥有永生确据。', keyVerse: '约一 4:8', keyChapter: 4, keyVerseNum: 8 },
  { code: '2JN', testament: 'NT', group: '普通书信', nameZh: '约翰二书', nameEn: '2 John', chapters: 1, theme: '在真理与爱心并行中彼此相爱。', keyVerse: '约二 1:6', keyChapter: 1, keyVerseNum: 6 },
  { code: '3JN', testament: 'NT', group: '普通书信', nameZh: '约翰三书', nameEn: '3 John', chapters: 1, theme: '款待忠心传道的客旅，与真理一同做工。', keyVerse: '约三 1:4', keyChapter: 1, keyVerseNum: 4 },
  { code: 'JUD', testament: 'NT', group: '普通书信', nameZh: '犹大书', nameEn: 'Jude', chapters: 1, theme: '为从前一次交付圣徒的真道竭力争辩。', keyVerse: '犹 1:24', keyChapter: 1, keyVerseNum: 24 },

  { code: 'REV', testament: 'NT', group: '启示文学', nameZh: '启示录', nameEn: 'Revelation', chapters: 22, theme: '得胜的羔羊与新天新地：“主耶稣啊，我愿祢来！”', keyVerse: '启 21:4', keyChapter: 21, keyVerseNum: 4 },
]
