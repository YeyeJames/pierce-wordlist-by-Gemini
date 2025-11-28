// ====== 1. 單字庫定義 (已包含您提供的所有單字) ======
const wordList = {
    "Week 1": [
        { word: "bank", meaning: "銀行" },
        { word: "camp", meaning: "露營" },
        { word: "hand", meaning: "手" },
        { word: "paint", meaning: "油漆" },
        { word: "plant", meaning: "植物" },
        { word: "pond", meaning: "池塘" },
        { word: "pump", meaning: "幫浦" },
        { word: "stamp", meaning: "郵票" },
        { word: "stand", meaning: "站立" },
        { word: "stump", meaning: "樹樁" },
        { word: "wind", meaning: "風" },
        { word: "wink", meaning: "眨眼" },
        { word: "hungry", meaning: "飢餓的" },
        { word: "lapping", meaning: "舔、拍打（水）" },
        { word: "milk", meaning: "牛奶" },
        { word: "quiet", meaning: "安靜的" },
        { word: "television", meaning: "電視" },
        { word: "backyard", meaning: "後院" },
        { word: "basement", meaning: "地下室" },
        { word: "clean", meaning: "打掃" },
        { word: "fly up", meaning: "飛起來" },
        { word: "keep-away", meaning: "躲避遊戲" },
        { word: "near", meaning: "近的" },
        { word: "upstairs", meaning: "樓上" }
    ],
    "Week 2": [
        { word: "belt", meaning: "皮帶" },
        { word: "elf", meaning: "小精靈" },
        { word: "gift", meaning: "禮物" },
        { word: "golf", meaning: "高爾夫" },
        { word: "left", meaning: "左邊" },
        { word: "lift", meaning: "提起" },
        { word: "melt", meaning: "融化" },
        { word: "quilt", meaning: "棉被" },
        { word: "raft", meaning: "木筏" },
        { word: "shelf", meaning: "架子" },
        { word: "wilt", meaning: "枯萎" },
        { word: "wolf", meaning: "狼" },
        { word: "came", meaning: "來了" },
        { word: "bait", meaning: "餌" },
        { word: "rake", meaning: "耙子" },
        { word: "hay", meaning: "乾草" },
        { word: "plate", meaning: "盤子" },
        { word: "pail", meaning: "水桶" },
        { word: "cane", meaning: "拐杖" },
        { word: "raise", meaning: "舉起" },
        { word: "grape", meaning: "葡萄" },
        { word: "say", meaning: "說" },
        { word: "aid", meaning: "幫助" },
        { word: "pain", meaning: "疼痛" },
        { word: "trail", meaning: "小徑" },
        { word: "stain", meaning: "汙漬" },
        { word: "blaze", meaning: "火焰" },
        { word: "almost", meaning: "幾乎" },
        { word: "dishes", meaning: "盤子" },
        { word: "everyone", meaning: "每個人" },
        { word: "family", meaning: "家人" },
        { word: "later", meaning: "之後" },
        { word: "soup", meaning: "湯" },
        { word: "still", meaning: "仍然" },
        { word: "together", meaning: "一起" },
        { word: "window", meaning: "窗戶" },
        { word: "children", meaning: "孩子們" },
        { word: "collar", meaning: "領子" },
        { word: "heel", meaning: "腳跟" },
        { word: "hurt", meaning: "受傷" },
        { word: "in front of", meaning: "在…前面" },
        { word: "lean", meaning: "傾斜" },
        { word: "pet store", meaning: "寵物店" },
        { word: "snort", meaning: "噴鼻息" }
    ],
    "Week 3": [
        { word: "scrape", meaning: "刮" },
        { word: "scratch", meaning: "抓" },
        { word: "screen", meaning: "螢幕" },
        { word: "scrub", meaning: "用力擦" },
        { word: "splash", meaning: "濺起" },
        { word: "split", meaning: "分開" },
        { word: "sprain", meaning: "扭傷" },
        { word: "spray", meaning: "噴灑" },
        { word: "spring", meaning: "春天 / 彈簧" },
        { word: "strap", meaning: "皮帶" },
        { word: "stripes", meaning: "條紋" },
        { word: "strong", meaning: "強壯的" },
        { word: "deep", meaning: "深的" },
        { word: "meal", meaning: "一餐" },
        { word: "sheep", meaning: "羊" },
        { word: "each", meaning: "每一個" },
        { word: "wheel", meaning: "輪子" },
        { word: "treat", meaning: "招待" },
        { word: "bean", meaning: "豆子" },
        { word: "seen", meaning: "看見（過去分詞）" },
        { word: "team", meaning: "團隊" },
        { word: "dream", meaning: "夢" },
        { word: "mean", meaning: "意思是" },
        { word: "leave", meaning: "離開" },
        { word: "cream", meaning: "奶油" },
        { word: "sleep", meaning: "睡覺" },
        { word: "sneeze", meaning: "打噴嚏" },
        { word: "copies", meaning: "副本" },
        { word: "enough", meaning: "足夠" },
        { word: "library", meaning: "圖書館" },
        { word: "number", meaning: "數字" },
        { word: "prizes", meaning: "獎品" },
        { word: "ribbon", meaning: "緞帶" },
        { word: "ring", meaning: "戒指" },
        { word: "rope", meaning: "繩子" },
        { word: "sign", meaning: "標誌" },
        { word: "tonight", meaning: "今晚" },
        { word: "happen", meaning: "發生" },
        { word: "miss", meaning: "想念" },
        { word: "nice", meaning: "好的" },
        { word: "steps", meaning: "階梯" },
        { word: "terrible", meaning: "可怕的" }
    ],
    "Week 4": [
        { word: "knee", meaning: "膝蓋" },
        { word: "kneel", meaning: "跪下" },
        { word: "knife", meaning: "刀" },
        { word: "knit", meaning: "編織" },
        { word: "knob", meaning: "圓形把手" },
        { word: "knock", meaning: "敲" },
        { word: "knot", meaning: "結" },
        { word: "wrap", meaning: "包起來" },
        { word: "wreath", meaning: "花圈" },
        { word: "wrench", meaning: "扳手" },
        { word: "wrist", meaning: "手腕" },
        { word: "write", meaning: "寫" },
        { word: "wrong", meaning: "錯的" },
        { word: "shy", meaning: "害羞的" },
        { word: "right", meaning: "正確的 / 右邊" },
        { word: "wide", meaning: "寬的" },
        { word: "light", meaning: "光 / 輕的" },
        { word: "pine", meaning: "松樹" },
        { word: "fight", meaning: "打架" },
        { word: "fly", meaning: "飛" },
        { word: "night", meaning: "夜晚" },
        { word: "dry", meaning: "乾的" },
        { word: "sight", meaning: "視線" },
        { word: "might", meaning: "可能" },
        { word: "tight", meaning: "緊的" },
        { word: "stripe", meaning: "條紋" },
        { word: "sly", meaning: "狡猾的" },
        { word: "cry", meaning: "哭" },
        { word: "basket", meaning: "籃子" },
        { word: "bend down", meaning: "彎下" },
        { word: "kind", meaning: "親切的 / 種類" },
        { word: "wave", meaning: "揮手 / 波浪" },
        { word: "enter", meaning: "進入" },
        { word: "never", meaning: "從不" },
        { word: "picture", meaning: "圖片" },
        { word: "proud", meaning: "驕傲的" },
        { word: "shiny", meaning: "閃亮的" },
        { word: "spray", meaning: "噴灑" }
    ],
    "Week 5": [
        { word: "brick", meaning: "磚" },
        { word: "check", meaning: "檢查" },
        { word: "chick", meaning: "小雞" },
        { word: "clock", meaning: "時鐘" },
        { word: "duck", meaning: "鴨子" },
        { word: "lock", meaning: "鎖" },
        { word: "pocket", meaning: "口袋" },
        { word: "rack", meaning: "架子" },
        { word: "rock", meaning: "岩石" },
        { word: "rocket", meaning: "火箭" },
        { word: "snack", meaning: "點心" },
        { word: "thick", meaning: "厚的" },
        { word: "track", meaning: "軌道" },
        { word: "poke", meaning: "戳" },
        { word: "boat", meaning: "船" },
        { word: "row", meaning: "划船" },
        { word: "goat", meaning: "山羊" },
        { word: "snow", meaning: "雪" },
        { word: "toad", meaning: "蟾蜍" },
        { word: "soap", meaning: "肥皂" },
        { word: "blow", meaning: "吹" },
        { word: "coat", meaning: "外套" },
        { word: "tow", meaning: "拖拉" },
        { word: "coach", meaning: "教練" },
        { word: "float", meaning: "漂浮" },
        { word: "toast", meaning: "吐司" },
        { word: "slow", meaning: "慢的" },
        { word: "globe", meaning: "地球" },
        { word: "at once", meaning: "立刻" },
        { word: "dog toys", meaning: "狗玩具" },
        { word: "guess", meaning: "猜" },
        { word: "inside", meaning: "裡面" },
        { word: "judge", meaning: "評判" },
        { word: "place", meaning: "地方" }
    ],
    "Week 6": [
        { word: "bright", meaning: "明亮的" },
        { word: "caught", meaning: "抓到" },
        { word: "eight", meaning: "八" },
        { word: "flight", meaning: "飛行" },
        { word: "high", meaning: "高的" },
        { word: "knight", meaning: "騎士" },
        { word: "light", meaning: "光" },
        { word: "night", meaning: "夜晚" },
        { word: "right", meaning: "正確的" },
        { word: "sign", meaning: "標誌" },
        { word: "sight", meaning: "視力" },
        { word: "straight", meaning: "直的" },
        { word: "tight", meaning: "緊的" },
        { word: "tune", meaning: "曲子" },
        { word: "moon", meaning: "月亮" },
        { word: "pool", meaning: "游泳池" },
        { word: "zoo", meaning: "動物園" },
        { word: "rude", meaning: "粗魯的" },
        { word: "soon", meaning: "很快" },
        { word: "boot", meaning: "長靴" },
        { word: "food", meaning: "食物" },
        { word: "tube", meaning: "管子" },
        { word: "room", meaning: "房間" },
        { word: "moose", meaning: "麋鹿" },
        { word: "goose", meaning: "鵝" },
        { word: "zoom", meaning: "嗖地飛" },
        { word: "balloon", meaning: "氣球" },
        { word: "shoot", meaning: "射擊" },
        { word: "a can of", meaning: "一罐" },
        { word: "enter", meaning: "進入" },
        { word: "first", meaning: "第一" },
        { word: "glitter", meaning: "閃光" },
        { word: "gold", meaning: "金子" },
        { word: "prizes", meaning: "獎品" },
        { word: "second", meaning: "第二" },
        { word: "sign up", meaning: "報名" },
        { word: "surely", meaning: "當然" },
        { word: "third", meaning: "第三" },
        { word: "look at", meaning: "看著" },
        { word: "no cost", meaning: "免費" },
        { word: "nod", meaning: "點頭" },
        { word: "paste", meaning: "黏貼" },
        { word: "permission", meaning: "許可" }
    ],
    "Week 7": [
        { word: "basement", meaning: "地下室" },
        { word: "bright-eyed", meaning: "眼神明亮的" },
        { word: "lean", meaning: "傾斜" },
        { word: "past", meaning: "過去" },
        { word: "wrong", meaning: "錯的" },
        { word: "remember", meaning: "記得" },
        { word: "clap", meaning: "拍手" },
        { word: "crowd", meaning: "人群" },
        { word: "hug", meaning: "擁抱" },
        { word: "nervous", meaning: "緊張的" },
        { word: "people", meaning: "人們" },
        { word: "ring", meaning: "戒指 / 鈴聲" }
    ],
    "Week 8": [
        { word: "different", meaning: "不同的" },
        { word: "hold up", meaning: "舉起" },
        { word: "lay down", meaning: "躺下" },
        { word: "other", meaning: "其他的" },
        { word: "racehorse", meaning: "賽馬" },
        { word: "win", meaning: "贏" },
        { word: "winner", meaning: "勝利者" }
    ],
    "Week 9": [
        { word: "what", meaning: "什麼" },
        { word: "clash", meaning: "衝突" },
        { word: "shock", meaning: "震驚" },
        { word: "while", meaning: "當…時" },
        { word: "shame", meaning: "可惜" },
        { word: "flash", meaning: "閃光" },
        { word: "where", meaning: "哪裡" },
        { word: "shine", meaning: "發亮" },
        { word: "why", meaning: "為什麼" },
        { word: "shore", meaning: "海岸" },
        { word: "shall", meaning: "將要" },
        { word: "share", meaning: "分享" },
        { word: "shadow", meaning: "影子" },
        { word: "whisper", meaning: "低語" },
        { word: "whiskers", meaning: "鬍鬚" },
        { word: "braid", meaning: "辮子" },
        { word: "chain", meaning: "鍊條" },
        { word: "hay", meaning: "乾草" },
        { word: "mail", meaning: "郵件" },
        { word: "pail", meaning: "水桶" },
        { word: "paint", meaning: "油漆" },
        { word: "pay", meaning: "付錢" },
        { word: "rain", meaning: "雨" },
        { word: "sail", meaning: "帆 / 航行" },
        { word: "stain", meaning: "汙漬" },
        { word: "train", meaning: "火車" },
        { word: "tray", meaning: "托盤" },
        { word: "beads", meaning: "珠子" },
        { word: "bean", meaning: "豆子" },
        { word: "beef", meaning: "牛肉" },
        { word: "bread", meaning: "麵包" },
        { word: "head", meaning: "頭" },
        { word: "heel", meaning: "腳跟" },
        { word: "leaf", meaning: "葉子" },
        { word: "screen", meaning: "螢幕" },
        { word: "seat", meaning: "座位" },
        { word: "steam", meaning: "蒸氣" },
        { word: "thread", meaning: "線" },
        { word: "tree", meaning: "樹" },
        { word: "climb", meaning: "爬" },
        { word: "myself", meaning: "我自己" },
        { word: "practice", meaning: "練習" },
        { word: "track", meaning: "軌道" },
        { word: "uncle", meaning: "叔叔" }
    ],
    "Week 10": [
        { word: "braid", meaning: "辮子" },
        { word: "chain", meaning: "鍊條" },
        { word: "hay", meaning: "乾草" },
        { word: "nail", meaning: "指甲 / 釘子" },
        { word: "pail", meaning: "水桶" },
        { word: "paint", meaning: "油漆" },
        { word: "pay", meaning: "付錢" },
        { word: "rain", meaning: "雨" },
        { word: "sail", meaning: "航行" },
        { word: "stain", meaning: "汙點" },
        { word: "beads", meaning: "珠子" },
        { word: "bean", meaning: "豆子" },
        { word: "beef", meaning: "牛肉" },
        { word: "bead", meaning: "珠子" },
        { word: "head", meaning: "頭" },
        { word: "heel", meaning: "腳跟" },
        { word: "leaf", meaning: "葉子" },
        { word: "screen", meaning: "螢幕" },
        { word: "seat", meaning: "座位" },
        { word: "steam", meaning: "蒸氣" },
        { word: "thread", meaning: "線" },
        { word: "tree", meaning: "樹" },
        { word: "climb", meaning: "爬" },
        { word: "myself", meaning: "我自己" },
        { word: "practice", meaning: "練習" },
        { word: "track", meaning: "軌道" },
        { word: "uncle", meaning: "叔叔" },
        { word: "whiskers", meaning: "鬍鬚" },
        { word: "wrote", meaning: "寫了" },
        { word: "clover", meaning: "酢漿草" },
        { word: "danger", meaning: "危險" },
        { word: "field", meaning: "田野" },
        { word: "noise", meaning: "噪音" },
        { word: "pass", meaning: "經過" },
        { word: "rest", meaning: "休息" },
        { word: "rumble", meaning: "隆隆聲" },
        { word: "sky", meaning: "天空" },
        { word: "thunder", meaning: "雷" }
    ],
    "Week 11": [
        { word: "blow", meaning: "吹" },
        { word: "bowl", meaning: "碗" },
        { word: "crow", meaning: "烏鴉" },
        { word: "goat", meaning: "山羊" },
        { word: "pillow", meaning: "枕頭" },
        { word: "road", meaning: "道路" },
        { word: "snow", meaning: "雪" },
        { word: "soap", meaning: "肥皂" },
        { word: "throw", meaning: "丟" },
        { word: "toad", meaning: "蟾蜍" },
        { word: "toast", meaning: "吐司" },
        { word: "window", meaning: "窗戶" },
        { word: "bath", meaning: "洗澡" },
        { word: "peach", meaning: "桃子" },
        { word: "tooth", meaning: "牙齒" },
        { word: "thin", meaning: "瘦的" },
        { word: "choke", meaning: "噎到" },
        { word: "much", meaning: "很多" },
        { word: "with", meaning: "和" },
        { word: "chick", meaning: "小雞" },
        { word: "teach", meaning: "教" },
        { word: "thank", meaning: "感謝" },
        { word: "child", meaning: "小孩" },
        { word: "chore", meaning: "家事" },
        { word: "reach", meaning: "到達" },
        { word: "thick", meaning: "厚的" },
        { word: "think", meaning: "思考" },
        { word: "carrot", meaning: "胡蘿蔔" },
        { word: "cool", meaning: "涼的" },
        { word: "gloves", meaning: "手套" },
        { word: "haircut", meaning: "理髮" },
        { word: "patch", meaning: "補丁" },
        { word: "pond", meaning: "池塘" },
        { word: "spring", meaning: "春天" },
        { word: "voice", meaning: "聲音" },
        { word: "wool", meaning: "羊毛" },
        { word: "acorn", meaning: "橡子" },
        { word: "angry", meaning: "生氣的" },
        { word: "as fast as", meaning: "盡可能快" },
        { word: "bless", meaning: "祝福" },
        { word: "chattering", meaning: "喋喋不休" },
        { word: "dig", meaning: "挖" },
        { word: "hill", meaning: "小山" },
        { word: "oak", meaning: "橡樹" },
        { word: "squirrel", meaning: "松鼠" },
        { word: "thief", meaning: "小偷" },
        { word: "tiny", meaning: "很小的" }
    ],
    "Week 12": [
        { word: "boot", meaning: "長靴" },
        { word: "cook", meaning: "煮" },
        { word: "hood", meaning: "帽兜" },
        { word: "hook", meaning: "鉤子" },
        { word: "hoop", meaning: "圈" },
        { word: "moose", meaning: "麋鹿" },
        { word: "pool", meaning: "游泳池" },
        { word: "school", meaning: "學校" },
        { word: "shook", meaning: "搖動（過去式）" },
        { word: "spoon", meaning: "湯匙" },
        { word: "stood", meaning: "站立（過去式）" },
        { word: "stool", meaning: "凳子" },
        { word: "cause", meaning: "原因" },
        { word: "claw", meaning: "爪" },
        { word: "crawl", meaning: "爬行" },
        { word: "draw", meaning: "畫" },
        { word: "faucet", meaning: "水龍頭" },
        { word: "fawn", meaning: "小鹿" },
        { word: "laundry", meaning: "洗衣" },
        { word: "paw", meaning: "爪子" },
        { word: "sauce", meaning: "醬汁" },
        { word: "shawl", meaning: "披巾" },
        { word: "straw", meaning: "吸管 / 稻草" },
        { word: "yawn", meaning: "打哈欠" },
        { word: "behind", meaning: "在後面" },
        { word: "berry", meaning: "漿果" },
        { word: "branches", meaning: "樹枝" },
        { word: "bushy tail", meaning: "毛茸茸的尾巴" },
        { word: "dance", meaning: "跳舞" },
        { word: "flag", meaning: "旗子" },
        { word: "insect", meaning: "昆蟲" },
        { word: "quick", meaning: "快的" },
        { word: "skunk", meaning: "臭鼬" },
        { word: "suddenly", meaning: "突然地" }
    ],
    "Week 13": [
        { word: "blew", meaning: "吹了" },
        { word: "chew", meaning: "咀嚼" },
        { word: "dew", meaning: "露水" },
        { word: "few", meaning: "少數" },
        { word: "flew", meaning: "飛了" },
        { word: "grew", meaning: "成長" },
        { word: "jewelry", meaning: "珠寶" },
        { word: "mew", meaning: "貓叫" },
        { word: "new", meaning: "新的" },
        { word: "screw", meaning: "螺絲" },
        { word: "stew", meaning: "燉菜" },
        { word: "threw", meaning: "丟了" },
        { word: "art", meaning: "藝術" },
        { word: "yard", meaning: "院子" },
        { word: "barn", meaning: "穀倉" },
        { word: "park", meaning: "公園" },
        { word: "hard", meaning: "困難的" },
        { word: "cart", meaning: "手推車" },
        { word: "dark", meaning: "黑暗" },
        { word: "farm", meaning: "農場" },
        { word: "shark", meaning: "鯊魚" },
        { word: "sharp", meaning: "銳利的" },
        { word: "harm", meaning: "傷害" },
        { word: "alarm", meaning: "鬧鐘" },
        { word: "arms", meaning: "手臂" },
        { word: "march", meaning: "三月 / 行進" },
        { word: "smart", meaning: "聰明的" },
        { word: "buzzing", meaning: "嗡嗡聲" },
        { word: "careful", meaning: "小心的" },
        { word: "fur", meaning: "毛" },
        { word: "hit", meaning: "打" },
        { word: "hole", meaning: "洞" },
        { word: "honey", meaning: "蜂蜜" },
        { word: "lick", meaning: "舔" },
        { word: "path", meaning: "小路" },
        { word: "sting", meaning: "螫" },
        { word: "stuck", meaning: "卡住的" },
        { word: "against", meaning: "反對" },
        { word: "hardly", meaning: "幾乎不" },
        { word: "meadow", meaning: "草地" },
        { word: "middle", meaning: "中間" },
        { word: "pit-pat", meaning: "噠噠聲" },
        { word: "space", meaning: "空間" },
        { word: "toss", meaning: "丟" },
        { word: "touch", meaning: "觸碰" },
        { word: "whistle", meaning: "口哨" }
    ],
    // Week 14 未提供，跳過
    "Week 15": [
        { word: "baby", meaning: "嬰兒" },
        { word: "bunny", meaning: "小兔子" },
        { word: "city", meaning: "城市" },
        { word: "cry", meaning: "哭" },
        { word: "dry", meaning: "乾的" },
        { word: "fly", meaning: "飛" },
        { word: "fry", meaning: "炸" },
        { word: "happy", meaning: "快樂的" },
        { word: "party", meaning: "派對" },
        { word: "pony", meaning: "小馬" },
        { word: "silly", meaning: "傻的" },
        { word: "sky", meaning: "天空" },
        { word: "story", meaning: "故事" },
        { word: "chain", meaning: "鏈子" },
        { word: "chop", meaning: "切" },
        { word: "shed", meaning: "棚子" },
        { word: "shelf", meaning: "架子" },
        { word: "thick", meaning: "厚的" },
        { word: "thin", meaning: "瘦的" },
        { word: "think", meaning: "思考" },
        { word: "thread", meaning: "線" },
        { word: "three", meaning: "三" },
        { word: "throat", meaning: "喉嚨" },
        { word: "whale", meaning: "鯨魚" },
        { word: "wheel", meaning: "輪子" },
        { word: "shines", meaning: "發光" },
        { word: "through", meaning: "穿過" },
        { word: "bouncing", meaning: "彈跳的" },
        { word: "spider", meaning: "蜘蛛" },
        { word: "webs", meaning: "網" },
        { word: "woods", meaning: "樹林" },
        { word: "glass", meaning: "玻璃" },
        { word: "tied together", meaning: "綁在一起" },
        { word: "drop", meaning: "掉下" },
        { word: "straight", meaning: "直的" },
        { word: "friendly", meaning: "友善的" },
        { word: "bless", meaning: "祝福" },
        { word: "blink", meaning: "眨眼" },
        { word: "crawl", meaning: "爬" },
        { word: "flat", meaning: "平的" },
        { word: "follow", meaning: "跟隨" },
        { word: "join", meaning: "加入" },
        { word: "rock", meaning: "岩石" },
        { word: "star", meaning: "星星" },
        { word: "swish", meaning: "唰地一聲" }
    ],
    "Week 16": [
        { word: "bath", meaning: "洗澡" },
        { word: "bench", meaning: "長凳" },
        { word: "branch", meaning: "樹枝" },
        { word: "brush", meaning: "刷子" },
        { word: "dish", meaning: "盤子" },
        { word: "ditch", meaning: "溝渠" },
        { word: "path", meaning: "小徑" },
        { word: "ring", meaning: "戒指" },
        { word: "swing", meaning: "盪鞦韆" },
        { word: "switch", meaning: "開關" },
        { word: "teeth", meaning: "牙齒" },
        { word: "watch", meaning: "手錶" },
        { word: "bird", meaning: "鳥" },
        { word: "more", meaning: "更多" },
        { word: "shirt", meaning: "襯衫" },
        { word: "horse", meaning: "馬" },
        { word: "first", meaning: "第一" },
        { word: "for", meaning: "為了" },
        { word: "girl", meaning: "女孩" },
        { word: "horn", meaning: "角" },
        { word: "dirt", meaning: "泥土" },
        { word: "short", meaning: "短的" },
        { word: "store", meaning: "商店" },
        { word: "morning", meaning: "早晨" },
        { word: "dinosaur", meaning: "恐龍" },
        { word: "third", meaning: "第三" },
        { word: "whirl", meaning: "旋轉" },
        { word: "appear", meaning: "出現" },
        { word: "decide", meaning: "決定" },
        { word: "furry", meaning: "毛茸茸的" },
        { word: "sister", meaning: "姐妹" },
        { word: "strange", meaning: "奇怪的" },
        { word: "tease", meaning: "取笑" }
    ],
    "Week 17": [
        { word: "barn", meaning: "穀倉" },
        { word: "card", meaning: "卡片" },
        { word: "dart", meaning: "飛鏢" },
        { word: "fern", meaning: "蕨類" },
        { word: "harp", meaning: "豎琴" },
        { word: "ladder", meaning: "梯子" },
        { word: "letter", meaning: "信" },
        { word: "number", meaning: "數字" },
        { word: "paper", meaning: "紙" },
        { word: "shark", meaning: "鯊魚" },
        { word: "slipper", meaning: "拖鞋" },
        { word: "water", meaning: "水" },
        { word: "yard", meaning: "院子" },
        { word: "flutter", meaning: "拍動" },
        { word: "flyer", meaning: "傳單" },
        { word: "minute", meaning: "分鐘" },
        { word: "nearby", meaning: "附近" },
        { word: "reach", meaning: "到達" },
        { word: "seem", meaning: "似乎" },
        { word: "throat", meaning: "喉嚨" },
        { word: "hummingbird", meaning: "蜂鳥" },
        { word: "afraid", meaning: "害怕" },
        { word: "exclaimed", meaning: "驚呼" },
        { word: "frightened", meaning: "害怕的" },
        { word: "lift", meaning: "抬起" },
        { word: "shut", meaning: "關上" },
        { word: "stretch", meaning: "伸展" },
        { word: "wide", meaning: "寬的" }
    ],
    "Week 18": [
        { word: "cork", meaning: "軟木塞" },
        { word: "corn", meaning: "玉米" },
        { word: "dirt", meaning: "泥土" },
        { word: "fork", meaning: "叉子" },
        { word: "horn", meaning: "角" },
        { word: "shirt", meaning: "襯衫" },
        { word: "short", meaning: "短的" },
        { word: "skirt", meaning: "裙子" },
        { word: "squirt", meaning: "噴出" },
        { word: "stir", meaning: "攪拌" },
        { word: "storm", meaning: "暴風雨" },
        { word: "third", meaning: "第三" },
        { word: "thorn", meaning: "荊棘" },
        { word: "burn", meaning: "燒" },
        { word: "curb", meaning: "路邊" },
        { word: "curl", meaning: "捲曲" },
        { word: "fur", meaning: "毛" },
        { word: "hurt", meaning: "受傷" },
        { word: "turn", meaning: "轉彎" },
        { word: "does", meaning: "做（第三人稱）" },
        { word: "were", meaning: "是（過去式）" },
        { word: "every", meaning: "每個" },
        { word: "very", meaning: "非常" },
        { word: "give", meaning: "給" },
        { word: "live", meaning: "生活" },
        { word: "thing", meaning: "東西" },
        { word: "your", meaning: "你的" },
        { word: "many", meaning: "許多" },
        { word: "who", meaning: "誰" },
        { word: "any", meaning: "任何" },
        { word: "away", meaning: "離開" },
        { word: "goes", meaning: "去（第三人稱）" },
        { word: "find", meaning: "找到" },
        { word: "kind", meaning: "種類 / 好的" },
        { word: "ago", meaning: "以前" },
        { word: "another", meaning: "另一個" },
        { word: "corner", meaning: "角落" },
        { word: "everywhere", meaning: "到處" },
        { word: "fold", meaning: "摺" },
        { word: "important", meaning: "重要的" },
        { word: "mouse", meaning: "老鼠" },
        { word: "neck", meaning: "脖子" },
        { word: "owl", meaning: "貓頭鷹" },
        { word: "sharp", meaning: "銳利的" },
        { word: "size", meaning: "尺寸" },
        { word: "supper", meaning: "晚餐" },
        { word: "argue", meaning: "爭吵" },
        { word: "bright", meaning: "明亮的" },
        { word: "button", meaning: "鈕扣" },
        { word: "chuckle", meaning: "輕笑" },
        { word: "ladybug", meaning: "瓢蟲" },
        { word: "prettiest", meaning: "最漂亮的" },
        { word: "shout", meaning: "叫喊" },
        { word: "spots", meaning: "斑點" },
        { word: "whole", meaning: "整個的" }
    ]
};

// ====== 2. 遊戲狀態與儲存 (LocalStorage) ======
let currentCoins = 0;
let correctStreak = 0; // 連續答對計數
let currentWord = null;
let currentWeekWords = [];
let wordIndex = 0;
// 商店商品狀態。hintTicket 會儲存數量
let purchasedItems = {}; 
let voiceSpeed = 1.0; // 預設語速

const COIN_BASE_REWARD = 10;
const COIN_BONUS_REWARD = 15;
const BONUS_STREAK = 3;

// 從 LocalStorage 載入狀態
function loadState() {
    currentCoins = parseInt(localStorage.getItem('pierceCoins') || 0);
    purchasedItems = JSON.parse(localStorage.getItem('piercePurchased') || '{}');
    voiceSpeed = parseFloat(localStorage.getItem('pierceVoiceSpeed') || 1.0);
}

// 儲存狀態到 LocalStorage
function saveState() {
    localStorage.setItem('pierceCoins', currentCoins);
    localStorage.setItem('piercePurchased', JSON.stringify(purchasedItems));
    localStorage.setItem('pierceVoiceSpeed', voiceSpeed);
}

// 更新金幣顯示
function updateCoinDisplay() {
    // 增加提示券數量顯示
    const hintCount = purchasedItems.hintTicket || 0;
    document.getElementById('current-coins').innerHTML = `
        💰 目前金幣: ${currentCoins} 
        ${hintCount > 0 ? `| 💡 提示券: ${hintCount} 張` : ''}
    `;
    const ruleElement = document.getElementById('coin-rule');
    ruleElement.innerHTML = `金幣獲取規則: 答對 +${COIN_BASE_REWARD} 🪙 / 連續答對 ${BONUS_STREAK} 題額外 +${COIN_BONUS_REWARD} 🌟`;
    initStore(); // 更新商店按鈕狀態
}

// ====== 3. 語音朗讀功能 (TTS) ======
const synth = window.speechSynthesis;
let availableVoices = [];

function populateVoices() {
    availableVoices = synth.getVoices().filter(voice => voice.lang.startsWith('en'));
}

if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = populateVoices;
}
populateVoices(); 

function speakWord(word) {
    if (synth.speaking) {
        synth.cancel();
    }
    const utterThis = new SpeechSynthesisUtterance(word);
    utterThis.rate = voiceSpeed; // 使用商店購買的語速
    
    // 選擇一個英文語音，如果找不到就用預設
    if (availableVoices.length > 0) {
        // 嘗試找一個聽起來比較自然或清楚的語音
        utterThis.voice = availableVoices.find(v => v.name.includes('Google US') || v.name.includes('Samantha')) || availableVoices[0]; 
    }

    utterThis.onerror = (event) => {
        console.error('SpeechSynthesisUtterance.onerror', event);
        // 離線模式下可能會有問題，簡單提示即可
    };
    synth.speak(utterThis);
}

// ====== 4. 遊戲流程控制 ======

function initWeekSelect() {
    const select = document.getElementById('week-select');
    Object.keys(wordList).forEach(week => {
        const option = document.createElement('option');
        option.value = week;
        option.textContent = week;
        select.appendChild(option);
    });
    // 預設選擇第一週
    select.value = Object.keys(wordList)[0];
    loadWeek(select.value);
}

function loadWeek(week) {
    if (wordList[week]) {
        currentWeekWords = [...wordList[week]].sort(() => Math.random() - 0.5); // 隨機打亂
        wordIndex = 0;
        document.getElementById('feedback-area').innerHTML = `<p>已載入 ${week}，共 ${currentWeekWords.length} 個單字。請點擊 🎧 朗讀單字 開始。</p>`;
        document.getElementById('next-btn').disabled = true;
        document.getElementById('submit-btn').disabled = false;
        document.getElementById('answer-input').value = '';
        currentWord = null;
        correctStreak = 0; // 更換週次，連擊歸零
    }
}

function nextWord() {
    document.getElementById('next-btn').disabled = true;
    document.getElementById('submit-btn').disabled = false;
    document.getElementById('answer-input').value = '';
    document.getElementById('feedback-area').innerHTML = '';

    if (wordIndex >= currentWeekWords.length) {
        document.getElementById('feedback-area').innerHTML = '🎉 **本週單字全部完成！** 請選擇下一週。';
        currentWord = null;
        return;
    }

    currentWord = currentWeekWords[wordIndex];
    wordIndex++;

    // 自動朗讀新單字
    speakWord(currentWord.word);
}

function checkAnswer() {
    if (!currentWord) {
        document.getElementById('feedback-area').innerHTML = '請先點擊 🎧 朗讀單字，取得題目。';
        return;
    }

    const userInput = document.getElementById('answer-input').value.trim().toLowerCase();
    const correctSpelling = currentWord.word.toLowerCase();
    const feedbackArea = document.getElementById('feedback-area');

    if (userInput === correctSpelling) {
        // 答對邏輯
        feedbackArea.className = 'correct';
        let feedbackHTML = `
            🥳 **太棒了！答對了！** <br>
            正確單字: **${currentWord.word}** <br>
            中文意思: **${currentWord.meaning}**
        `;

        // 金幣獎勵
        currentCoins += COIN_BASE_REWARD;
        correctStreak++;

        if (correctStreak >= BONUS_STREAK) {
            currentCoins += COIN_BONUS_REWARD;
            feedbackHTML += `<br> 🌟 **連續答對 BONUS!** 額外獲得 ${COIN_BONUS_REWARD} 金幣！`;
            correctStreak = 0; // 重置連擊
            if (purchasedItems.fireworks) {
                // 購買煙火後，連擊成功會發射煙火
                triggerFireworks(); 
            }
        }
        feedbackArea.innerHTML = feedbackHTML;
        updateCoinDisplay();
        saveState();

    } else {
        // 答錯邏輯
        feedbackArea.className = 'incorrect';
        feedbackArea.innerHTML = `
            ❌ **錯了喔！** <br>
            您的拼字: ${userInput} <br>
            正確拼字: **${currentWord.word}** <br>
            中文意思: ${currentWord.meaning}
        `;
        correctStreak = 0; // 答錯連擊歸零
    }

    document.getElementById('submit-btn').disabled = true;
    document.getElementById('next-btn').disabled = false;
}

function useHint() {
    if (!currentWord) {
        alert("請先取得題目才能使用提示券。");
        return;
    }

    if ((purchasedItems.hintTicket || 0) <= 0) {
        alert("您沒有提示券了，請到商店購買！");
        return;
    }

    purchasedItems.hintTicket--;
    
    const firstLetter = currentWord.word[0];
    alert(`💡 提示：這個單字的第一個字母是 "${firstLetter.toUpperCase()}"。`);

    // 在輸入框提示
    document.getElementById('answer-input').value = firstLetter;
    
    updateCoinDisplay();
    saveState();
}

// ====== 5. 商店系統 ======
const storeItems = [
    { id: 'fireworks', name: '🎆 歡呼煙火包 (永久)', cost: 100, description: '購買後，每次連續答對成功時，會釋放一次歡慶煙火！' },
    { id: 'slowerVoice', name: '🐢 慢速語音 (永久)', cost: 200, description: '購買後，朗讀速度會變慢 (0.7x)，更容易聽清楚。' },
    { id: 'hintTicket', name: '💡 提示券 (消耗品)', cost: 50, description: '購買後可點擊使用，提示單字的第一個字母。' },
    { id: 'funVoice', name: '🤖 機器人語音包 (永久)', cost: 300, description: '購買後，語音會變成有趣的機器人/特殊音效。' }
];

function initStore() {
    const storeDiv = document.getElementById('store-items');
    storeDiv.innerHTML = ''; // 清空舊商品

    storeItems.forEach(item => {
        const isOwned = purchasedItems[item.id] && item.id !== 'hintTicket';
        const currentCost = item.cost;
        const buttonText = isOwned ? '已擁有' : '購買';
        const isDisabled = isOwned || currentCoins < currentCost;
        const quantity = item.id === 'hintTicket' ? ` (庫存: ${purchasedItems.hintTicket || 0} 張)` : '';

        const itemDiv = document.createElement('div');
        itemDiv.className = 'store-item';
        itemDiv.innerHTML = `
            <div>
                <strong>${item.name}</strong> ${quantity} <br>
                <p style="font-size:0.8em; margin: 0; color:#666;">${item.description}</p>
            </div>
            <button class="buy-btn" data-id="${item.id}" data-cost="${currentCost}" ${isDisabled ? 'disabled' : ''}>
                ${buttonText} (${currentCost} 💰)
            </button>
        `;
        storeDiv.appendChild(itemDiv);
    });

    // 為所有購買按鈕添加事件監聽
    storeDiv.querySelectorAll('.buy-btn').forEach(button => {
        button.addEventListener('click', handlePurchase);
    });
    
    // 額外新增「使用提示券」按鈕
    if (purchasedItems.hintTicket > 0) {
         const hintButton = document.createElement('button');
         hintButton.id = 'use-hint-btn';
         hintButton.className = 'action-btn';
         hintButton.style.backgroundColor = '#9CCC65';
         hintButton.style.marginRight = '10px';
         hintButton.textContent = `💡 使用提示券 (剩餘 ${purchasedItems.hintTicket} 張)`;
         
         // 確保按鈕只出現一次，並且放在 quiz-area 附近
         let existingBtn = document.getElementById('use-hint-btn');
         if (existingBtn) {
             existingBtn.remove();
         }
         
         const quizArea = document.getElementById('quiz-area');
         quizArea.insertBefore(hintButton, quizArea.querySelector('#submit-btn'));

         hintButton.addEventListener('click', useHint);
    } else {
        let existingBtn = document.getElementById('use-hint-btn');
        if (existingBtn) existingBtn.remove();
    }
}

function handlePurchase(event) {
    const itemId = event.target.dataset.id;
    const item = storeItems.find(i => i.id === itemId);
    const cost = parseInt(event.target.dataset.cost);

    if (!item || currentCoins < cost) {
        alert('金幣不足，請努力賺取更多金幣！');
        return;
    }

    currentCoins -= cost;
    alert(`🎉 恭喜您購買了 ${item.name}！扣除 ${cost} 金幣。`);

    // 處理商品效果
    if (itemId === 'fireworks') {
        purchasedItems.fireworks = true;
        triggerFireworks(3000); // 購買時先放一次
    } else if (itemId === 'slowerVoice') {
        purchasedItems.slowerVoice = true;
        voiceSpeed = 0.7; // 慢速語音
    } else if (itemId === 'funVoice') {
        purchasedItems.funVoice = true;
        // 這裡可以實現更複雜的語音包切換邏輯，例如修改 utterThis.voice
        alert("語音包已啟用！現在朗讀可能會更有趣！(實際效果取決於瀏覽器支援)");
    } else if (itemId === 'hintTicket') {
        // 提示券是消耗品
        purchasedItems.hintTicket = (purchasedItems.hintTicket || 0) + 1;
    }

    updateCoinDisplay();
    saveState();
    initStore(); // 重新渲染商店，更新按鈕狀態
}

// 煙火效果
function triggerFireworks(duration = 2000) {
    const fireworks = document.getElementById('fireworks-display');
    fireworks.classList.remove('hidden');
    fireworks.style.animation = 'none'; // 重啟動畫
    void fireworks.offsetWidth; // 觸發重排
    fireworks.style.animation = 'fadeOut 2s forwards';

    setTimeout(() => {
        fireworks.classList.add('hidden');
    }, duration);
}

// ====== 6. 事件監聽與初始化 ======
document.addEventListener('DOMContentLoaded', () => {
    loadState(); // 載入狀態
    initWeekSelect(); // 初始化週次選擇
    updateCoinDisplay(); // 顯示金幣並初始化商店
    

    // 週次選擇變更
    document.getElementById('week-select').addEventListener('change', (e) => {
        loadWeek(e.target.value);
    });

    // 朗讀單字
    document.getElementById('read-word-btn').addEventListener('click', () => {
        if (!currentWord) {
             // 如果是遊戲剛開始，或完成一週，點擊朗讀就是下一題
            nextWord();
        } else {
            // 只是重新朗讀
            speakWord(currentWord.word);
        }
    });

    // 檢查答案
    document.getElementById('submit-btn').addEventListener('click', checkAnswer);
    // 允許按 Enter 檢查答案
    document.getElementById('answer-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !document.getElementById('submit-btn').disabled) {
            checkAnswer();
        }
    });

    // 下一題
    document.getElementById('next-btn').addEventListener('click', nextWord);

    // 切換商店
    document.getElementById('toggle-store-btn').addEventListener('click', () => {
        const storeContent = document.getElementById('store-content');
        storeContent.classList.toggle('hidden');
        if (!storeContent.classList.contains('hidden')) {
            initStore(); // 每次打開商店時刷新按鈕狀態
        }
    });
});