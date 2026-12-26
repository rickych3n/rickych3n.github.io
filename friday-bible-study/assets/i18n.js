(function () {
  'use strict';

  var english = null;
  var currentLang = 'zh-Hant';
  var requested = (location.hash.match(/(?:^#|&)lang=(zh-Hant|zh-Hans|en)(?:&|$)/) || [])[1];
  if (requested) currentLang = requested;

  var simpChars = {"簽":"签","價":"价","階":"阶","偉":"伟","紅":"红","並":"并","乾":"干","亂":"乱","亞":"亚","佔":"占","來":"来","個":"个","們":"们","淨":"净","備":"备","傳":"传","傷":"伤","僕":"仆","儀":"仪","內":"内","兩":"两","別":"别","則":"则","剛":"刚","劃":"划","動":"动","勝":"胜","勢":"势","區":"区","卻":"却","厭":"厌","厲":"厉","參":"参","叢":"丛","員":"员","問":"问","啟":"启","單":"单","嗎":"吗","嚴":"严","囑":"嘱","國":"国","圍":"围","執":"执","堅":"坚","報":"报","場":"场","墊":"垫","壓":"压","壞":"坏","奪":"夺","姊":"姐","師":"师","學":"学","實":"实","審":"审","寫":"写","將":"将","尋":"寻","對":"对","導":"导","岡":"冈","崗":"岗","帳":"帐","帶":"带","幫":"帮","幾":"几","張":"张","強":"强","彌":"弥","後":"后","從":"从","復":"复","徹":"彻","悅":"悦","惡":"恶","愛":"爱","態":"态","慣":"惯","憐":"怜","憑":"凭","憫":"悯","應":"应","懲":"惩","懼":"惧","戰":"战","戶":"户","掙":"挣","揀":"拣","揚":"扬","損":"损","搶":"抢","擁":"拥","擊":"击","據":"据","擠":"挤","敵":"敌","斷":"断","於":"于","時":"时","暫":"暂","曆":"历","書":"书","會":"会","條":"条","棄":"弃","極":"极","樣":"样","機":"机","櫃":"柜","權":"权","歡":"欢","歷":"历","殘":"残","殺":"杀","氣":"气","沒":"没","況":"况","準":"准","溫":"温","滅":"灭","滿":"满","灣":"湾","為":"为","無":"无","煙":"烟","燈":"灯","爭":"争","猶":"犹","獨":"独","獻":"献","現":"现","當":"当","發":"发","眾":"众","確":"确","碼":"码","禮":"礼","禱":"祷","稱":"称","穌":"稣","穩":"稳","競":"竞","筆":"笔","節":"节","範":"范","糧":"粮","約":"约","純":"纯","終":"终","組":"组","結":"结","絕":"绝","給":"给","統":"统","經":"经","網":"网","線":"线","縮":"缩","縱":"纵","總":"总","績":"绩","繫":"系","罰":"罚","義":"义","習":"习","聖":"圣","聯":"联","聲":"声","職":"职","聽":"听","腦":"脑","腳":"脚","腸":"肠","臨":"临","與":"与","舉":"举","舊":"旧","萬":"万","著":"着","葦":"苇","藉":"借","蘆":"芦","處":"处","號":"号","衛":"卫","衝":"冲","補":"补","裡":"里","見":"见","規":"规","視":"视","親":"亲","覺":"觉","覽":"览","觀":"观","觸":"触","計":"计","討":"讨","記":"记","設":"设","許":"许","訴":"诉","評":"评","試":"试","詩":"诗","話":"话","誕":"诞","誤":"误","說":"说","誰":"谁","請":"请","論":"论","講":"讲","證":"证","議":"议","護":"护","讀":"读","讓":"让","貧":"贫","貴":"贵","資":"资","賜":"赐","質":"质","賽":"赛","贏":"赢","贖":"赎","踐":"践","踴":"踊","蹟":"迹","躍":"跃","軟":"软","輯":"辑","輸":"输","輿":"舆","轄":"辖","辦":"办","辯":"辩","這":"这","連":"连","週":"周","進":"进","過":"过","達":"达","選":"选","還":"还","邊":"边","邏":"逻","醫":"医","釋":"释","銀":"银","鋪":"铺","錄":"录","錢":"钱","錯":"错","鍵":"键","長":"长","門":"门","開":"开","間":"间","閱":"阅","關":"关","陳":"陈","際":"际","隨":"随","險":"险","隱":"隐","隻":"只","離":"离","難":"难","電":"电","靈":"灵","靜":"静","項":"项","順":"顺","預":"预","領":"领","題":"题","願":"愿","顛":"颠","類":"类","顧":"顾","顯":"显","風":"风","飢":"饥","餅":"饼","餓":"饿","馬":"马","驗":"验","體":"体","鬥":"斗","鮮":"鲜","麥":"麦","麵":"面","麼":"么","點":"点","責":"责","諸":"诸","異":"异","禍":"祸","爾":"尔","頓":"顿","農":"农","墜":"坠","陰":"阴","譯":"译","瑪":"玛","聰":"聪","嬰":"婴","勞":"劳","擔":"担","軛":"轭","謙":"谦","認":"认","奧":"奥","夠":"够","輕":"轻","掃":"扫","畫":"画","裝":"装","瀏":"浏","驟":"骤","丟":"丢","侷":"局","係":"系","僅":"仅","優":"优","兒":"儿","務":"务","勵":"励","壯":"壮","壽":"寿","奮":"奋","婦":"妇","媽":"妈","寬":"宽","層":"层","屬":"属","廚":"厨","徑":"径","慮":"虑","憊":"惫","憤":"愤","懷":"怀","掛":"挂","撐":"撑","擇":"择","敗":"败","數":"数","東":"东","樂":"乐","標":"标","歲":"岁","歸":"归","決":"决","淚":"泪","溝":"沟","澆":"浇","澤":"泽","濟":"济","燒":"烧","燭":"烛","犧":"牺","狀":"状","療":"疗","癒":"愈","癮":"瘾","盡":"尽","礙":"碍","種":"种","積":"积","簡":"简","紀":"纪","紐":"纽","紮":"扎","維":"维","緒":"绪","編":"编","緩":"缓","聞":"闻","脛":"胫","艱":"艰","茲":"兹","萊":"莱","藥":"药","虛":"虚","蠟":"蜡","術":"术","複":"复","詛":"诅","語":"语","課":"课","調":"调","諱":"讳","諾":"诺","謐":"谧","謝":"谢","識":"识","變":"变","負":"负","賓":"宾","賬":"账","賴":"赖","跡":"迹","軀":"躯","車":"车","軌":"轨","較":"较","載":"载","轉":"转","遠":"远","適":"适","邁":"迈","鐘":"钟","雖":"虽","雜":"杂","響":"响","須":"须","頭":"头","額":"额","飛":"飞","養":"养","饒":"饶","驅":"驱","驕":"骄","鬆":"松","鬧":"闹","齡":"龄","廣":"广","擾":"扰","橫":"横","欄":"栏","訊":"讯","裝":"装","練":"练","螢":"萤","頁":"页","緊":"紧","詢":"询","圖":"图","綠":"绿","纏":"缠","獄":"狱","潔":"洁","痲":"麻","甦":"苏","鑰":"钥","鬍":"胡","鬚":"须","頰":"颊","獅":"狮","鴿":"鸽","蔭":"荫","鋼":"钢","憂":"忧","詞":"词","隊":"队","團":"团","啞":"哑","驚":"惊","孫":"孙","趕":"赶","紛":"纷","褻":"亵","瀆":"渎","樹":"树","誣":"诬","駁":"驳","採":"采","財":"财","賺":"赚","續":"续","恥":"耻","減":"减"};
  var simpPattern = new RegExp('[' + Object.keys(simpChars).join('') + ']', 'g');
  function toSimplified(value) {
    return value.replace(simpPattern, function (character) { return simpChars[character] || character; });
  }

  var attributeEnglish = {
    '今天日期': 'Today’s date',
    '主要導覽': 'Main navigation',
    '字體大小': 'Text size',
    '縮小字體': 'Decrease text size',
    '恢復預設字體': 'Reset text size',
    '放大字體': 'Increase text size',
    '一碗牛肉麵': 'A bowl of beef noodle soup',
    '例如：主題、經文或日期': 'For example: topic, Scripture passage, or date'
  };

  var webScripture = {
    "經文｜馬太福音 11:20–30（和合本）": "Scripture | Matthew 11:20–30 — World English Bible (WEB)",
    "耶穌在諸城中行了許多異能，那些城的人終不悔改，就在那時候責備他們，說：": "Then he began to denounce the cities in which most of his mighty works had been done, because they didn’t repent.",
    "「哥拉汛哪，你有禍了！伯賽大啊，你有禍了！因為在你們中間所行的異能，若行在泰爾、西頓，他們早已披麻蒙灰悔改了。": "“Woe to you, Chorazin! Woe to you, Bethsaida! For if the mighty works had been done in Tyre and Sidon which were done in you, they would have repented long ago in sackcloth and ashes.",
    "但我告訴你們，當審判的日子，泰爾、西頓所受的，比你們還容易受呢！": "But I tell you, it will be more tolerable for Tyre and Sidon on the day of judgment than for you.",
    "迦百農啊，你已經升到天上（或譯：你將要升到天上嗎），將來必墜落陰間；因為在你那裡所行的異能，若行在所多瑪，它還可以存到今日。": "You, Capernaum, who are exalted to heaven, you will go down to Hades. For if the mighty works had been done in Sodom which were done in you, it would have remained until today.",
    "但我告訴你們，當審判的日子，所多瑪所受的，比你還容易受呢！」": "But I tell you that it will be more tolerable for the land of Sodom on the day of judgment than for you.”",
    "那時，耶穌說：「父啊，天地的主，我感謝你！因為你將這些事向聰明通達人就藏起來，向嬰孩就顯出來。": "At that time, Jesus answered, “I thank you, Father, Lord of heaven and earth, that you hid these things from the wise and understanding, and revealed them to infants.",
    "父啊，是的，因為你的美意本是如此。": "Yes, Father, for so it was well-pleasing in your sight.",
    "一切所有的，都是我父交付我的；除了父，沒有人知道子；除了子和子所願意指示的，沒有人知道父。": "All things have been delivered to me by my Father. No one knows the Son, except the Father; neither does anyone know the Father, except the Son and he to whom the Son desires to reveal him.",
    "凡勞苦擔重擔的人可以到我這裡來，我就使你們得安息。": "Come to me, all you who labor and are heavily burdened, and I will give you rest.",
    "我心裡柔和謙卑，你們當負我的軛，學我的樣式；這樣，你們心裡就必得享安息。": "Take my yoke upon you and learn from me, for I am gentle and humble in heart; and you will find rest for your souls.",
    "因為我的軛是容易的，我的擔子是輕省的。」": "For my yoke is easy, and my burden is light.”",
    "經文（太 11:20）：「耶穌在諸城中行了許多異能，那些城的人終不悔改。」": "Scripture (Matthew 11:20, World English Bible (WEB)): “Then he began to denounce the cities in which most of his mighty works had been done, because they didn’t repent.”",
    "經文（太 11:20）：「就在那時候責備他們。」": "Scripture (Matthew 11:20, World English Bible (WEB)): “Then he began to denounce the cities.”",
    "經文（太 11:21–22）：「因為在你們中間所行的異能，若行在泰爾、西頓，他們早已披麻蒙灰悔改了。」": "Scripture (Matthew 11:21–22, World English Bible (WEB)): “For if the mighty works had been done in Tyre and Sidon which were done in you, they would have repented long ago in sackcloth and ashes.”",
    "經文（太 11:23）：「你已經升到天上……將來必墜落陰間。」": "Scripture (Matthew 11:23, World English Bible (WEB)): “You, Capernaum, who are exalted to heaven, you will go down to Hades.”",
    "經文（太 11:23–24）：「因為在你那裡所行的異能，若行在所多瑪，它還可以存到今日。」": "Scripture (Matthew 11:23–24, World English Bible (WEB)): “For if the mighty works had been done in Sodom which were done in you, it would have remained until today.”",
    "經文（太 11:25）：「你將這些事向聰明通達人就藏起來，向嬰孩就顯出來。」": "Scripture (Matthew 11:25, World English Bible (WEB)): “You hid these things from the wise and understanding, and revealed them to infants.”",
    "經文（太 11:26）：「父啊，是的，因為你的美意本是如此。」": "Scripture (Matthew 11:26, World English Bible (WEB)): “Yes, Father, for so it was well-pleasing in your sight.”",
    "經文（太 11:27）：「除了父，沒有人知道子；除了子和子所願意指示的，沒有人知道父。」": "Scripture (Matthew 11:27, World English Bible (WEB)): “No one knows the Son, except the Father; neither does anyone know the Father, except the Son and he to whom the Son desires to reveal him.”",
    "經文（太 11:28）：「凡勞苦擔重擔的人可以到我這裡來，我就使你們得安息。」": "Scripture (Matthew 11:28, World English Bible (WEB)): “Come to me, all you who labor and are heavily burdened, and I will give you rest.”",
    "經文（太 11:28–29）：「到我這裡來……負我的軛，學我的樣式……你們心裡就必得享安息。」": "Scripture (Matthew 11:28–29, World English Bible (WEB)): “Come to me … Take my yoke upon you and learn from me … and you will find rest for your souls.”",
    "經文（太 11:30）：「因為我的軛是容易的，我的擔子是輕省的。」": "Scripture (Matthew 11:30, World English Bible (WEB)): “For my yoke is easy, and my burden is light.”",
    '經文｜馬太福音 12:1–14': 'Scripture | Matthew 12:1–14 — World English Bible (WEB)',
    '那時，耶穌在安息日從麥地經過。他的門徒餓了，就掐起麥穗來吃。': 'At that time, Jesus went on the Sabbath day through the grain fields. His disciples were hungry and began to pluck heads of grain and to eat.',
    '法利賽人看見，就對耶穌說：「看哪，你的門徒做安息日不可做的事了！」': 'But the Pharisees, when they saw it, said to him, "Behold, your disciples do what is not lawful to do on the Sabbath."',
    '耶穌對他們說：「經上記著大衛和跟從他的人飢餓之時所做的事，你們沒有念過嗎？': 'But he said to them, "Haven\'t you read what David did when he was hungry, and those who were with him:',
    '他怎麼進了神的殿，吃了陳設餅，這餅不是他和跟從他的人可以吃的，惟獨祭司才可以吃。': 'how he entered into God\'s house and ate the show bread, which was not lawful for him to eat, nor for those who were with him, but only for the priests?',
    '再者，律法上所記的，當安息日，祭司在殿裡犯了安息日，還是沒有罪，你們沒有念過嗎？': 'Or have you not read in the law that on the Sabbath day the priests in the temple profane the Sabbath and are guiltless?',
    '但我告訴你們，在這裡有一人比殿更大。': 'But I tell you that one greater than the temple is here.',
    '「我喜愛憐恤，不喜愛祭祀。」你們若明白這話的意思，就不將無罪的當作有罪的了。': 'But if you had known what this means, \'I desire mercy, and not sacrifice,\' you wouldn\'t have condemned the guiltless.',
    '因為人子是安息日的主。」': 'For the Son of Man is Lord of the Sabbath."',
    '耶穌離開那地方，進了一個會堂。': 'He departed from there and went into their synagogue.',
    '那裡有一個人枯乾了一隻手。有人問耶穌說：「安息日治病，可以不可以？」意思是要控告他。': 'And behold, there was a man with a withered hand. They asked him, "Is it lawful to heal on the Sabbath day?" so that they might accuse him.',
    '耶穌說：「你們中間誰有一隻羊，當安息日掉在坑裡，不把它抓住拉上來呢？': 'He said to them, "What man is there among you who has one sheep, and if this one falls into a pit on the Sabbath day, won\'t he grab on to it and lift it out?',
    '人比羊何等貴重呢！所以，在安息日做善事是可以的。」': 'Of how much more value then is a man than a sheep! Therefore it is lawful to do good on the Sabbath day."',
    '於是對那人說：「伸出手來！」他把手一伸，手就復了原，和那隻手一樣。': 'Then he told the man, "Stretch out your hand." He stretched it out; and it was restored whole, just like the other.',
    '法利賽人出去，商議怎樣可以除滅耶穌。': 'But the Pharisees went out and conspired against him, how they might destroy him.',
    '經文（太 12:1–2）：「那時，耶穌在安息日從麥地經過。他的門徒餓了，就掐起麥穗來吃。法利賽人看見，就對耶穌說：『看哪，你的門徒做安息日不可做的事了！』」': 'Scripture (Matthew 12:1–2, World English Bible (WEB)): “At that time, Jesus went on the Sabbath day through the grain fields. His disciples were hungry and began to pluck heads of grain and to eat. But the Pharisees, when they saw it, said to him, "Behold, your disciples do what is not lawful to do on the Sabbath."”',
    '經文（太 12:3–4）：「經上記著大衛和跟從他的人飢餓之時所做的事……他怎麼進了神的殿，吃了陳設餅……惟獨祭司才可以吃。」': 'Scripture (Matthew 12:3–4, World English Bible (WEB)): “Haven\'t you read what David did when he was hungry, and those who were with him: how he entered into God\'s house and ate the show bread … but only for the priests?”',
    '經文（太 12:5）：「當安息日，祭司在殿裡犯了安息日，還是沒有罪，你們沒有念過嗎？」': 'Scripture (Matthew 12:5, World English Bible (WEB)): “Or have you not read in the law that on the Sabbath day the priests in the temple profane the Sabbath and are guiltless?”',
    '經文（太 12:6）：「但我告訴你們，在這裡有一人比殿更大。」': 'Scripture (Matthew 12:6, World English Bible (WEB)): “But I tell you that one greater than the temple is here.”',
    '經文（太 12:7）：「我喜愛憐恤，不喜愛祭祀。你們若明白這話的意思，就不將無罪的當作有罪的了。」': 'Scripture (Matthew 12:7, World English Bible (WEB)): “But if you had known what this means, \'I desire mercy, and not sacrifice,\' you wouldn\'t have condemned the guiltless.”',
    '經文（太 12:8）：「因為人子是安息日的主。」': 'Scripture (Matthew 12:8, World English Bible (WEB)): “For the Son of Man is Lord of the Sabbath.”',
    '經文（太 12:9–10）：「那裡有一個人枯乾了一隻手。有人問耶穌說：『安息日治病，可以不可以？』意思是要控告他。」': 'Scripture (Matthew 12:9–10, World English Bible (WEB)): “And behold, there was a man with a withered hand. They asked him, "Is it lawful to heal on the Sabbath day?" so that they might accuse him.”',
    '經文（太 12:11–12）：「誰有一隻羊，當安息日掉在坑裡，不把它抓住拉上來呢？人比羊何等貴重呢！所以，在安息日做善事是可以的。」': 'Scripture (Matthew 12:11–12, World English Bible (WEB)): “What man is there among you who has one sheep, and if this one falls into a pit on the Sabbath day, won\'t he grab on to it and lift it out? Of how much more value then is a man than a sheep! Therefore it is lawful to do good on the Sabbath day.”',
    '經文（太 12:13–14）：「他把手一伸，手就復了原……法利賽人出去，商議怎樣可以除滅耶穌。」': 'Scripture (Matthew 12:13–14, World English Bible (WEB)): “He stretched it out; and it was restored whole, just like the other. But the Pharisees went out and conspired against him, how they might destroy him.”',
    '經文（太 12:1–14）：「我喜愛憐恤，不喜愛祭祀……因為人子是安息日的主。」': 'Scripture (Matthew 12:1–14, World English Bible (WEB)): “I desire mercy, and not sacrifice … For the Son of Man is Lord of the Sabbath.”',
    '經文｜馬太福音 12:15–21（和合本）': 'Scripture | Matthew 12:15–21 — World English Bible (WEB)',
    '耶穌知道了，就離開那裡，有許多人跟著他；他把他們的病人都治好了，': 'Jesus, perceiving that, withdrew from there. Great multitudes followed him; and he healed them all,',
    '又囑咐他們，不要給他傳名。': 'and commanded them that they should not make him known,',
    '這是要應驗先知以賽亞的話，說：': 'that it might be fulfilled which was spoken through Isaiah the prophet, saying,',
    '「看哪，我的僕人，我所揀選、所親愛、心裡所喜悅的；我要將我的靈賜給他，他必將公理傳給外邦。': '"Behold, my servant whom I have chosen, my beloved in whom my soul is well pleased. I will put my Spirit on him. He will proclaim justice to the nations.',
    '他不爭競，不喧嚷；街上也沒有人聽見他的聲音。': 'He will not strive, nor shout, neither will anyone hear his voice in the streets.',
    '壓傷的蘆葦，他不折斷；將殘的燈火，他不吹滅，等他施行公理，叫公理得勝。': 'He won\'t break a bruised reed. He won\'t quench a smoking flax, until he leads justice to victory.',
    '外邦人都要仰望他的名。」': 'In his name, the nations will hope."',
    '經文（太 12:14–15 上）：「法利賽人出去，商議怎樣可以除滅耶穌。耶穌知道了，就離開那裡」': 'Scripture (Matthew 12:14–15a, World English Bible (WEB)): “But the Pharisees went out and conspired against him, how they might destroy him. Jesus, perceiving that, withdrew from there.”',
    '經文（太 12:15 下）：「有許多人跟著他；他把他們的病人都治好了」': 'Scripture (Matthew 12:15b, World English Bible (WEB)): “Great multitudes followed him; and he healed them all.”',
    '經文（太 12:16）：「又囑咐他們，不要給他傳名。」': 'Scripture (Matthew 12:16, World English Bible (WEB)): “and commanded them that they should not make him known,”',
    '經文（太 12:17）：「這是要應驗先知以賽亞的話，說：」': 'Scripture (Matthew 12:17, World English Bible (WEB)): “that it might be fulfilled which was spoken through Isaiah the prophet, saying,”',
    '經文（太 12:18 上）：「看哪，我的僕人，我所揀選、所親愛、心裡所喜悅的；我要將我的靈賜給他」': 'Scripture (Matthew 12:18a, World English Bible (WEB)): “Behold, my servant whom I have chosen, my beloved in whom my soul is well pleased. I will put my Spirit on him.”',
    '經文（太 12:18 下）：「他必將公理傳給外邦。」': 'Scripture (Matthew 12:18b, World English Bible (WEB)): “He will proclaim justice to the nations.”',
    '經文（太 12:19）：「他不爭競，不喧嚷；街上也沒有人聽見他的聲音。」': 'Scripture (Matthew 12:19, World English Bible (WEB)): “He will not strive, nor shout, neither will anyone hear his voice in the streets.”',
    '經文（太 12:20 上）：「壓傷的蘆葦，他不折斷；將殘的燈火，他不吹滅，」': 'Scripture (Matthew 12:20a, World English Bible (WEB)): “He won\'t break a bruised reed. He won\'t quench a smoking flax,”',
    '經文（太 12:20 下）：「等他施行公理，叫公理得勝。」': 'Scripture (Matthew 12:20b, World English Bible (WEB)): “until he leads justice to victory.”',
    '經文（太 12:21）：「外邦人都要仰望他的名。」': 'Scripture (Matthew 12:21, World English Bible (WEB)): “In his name, the nations will hope.”',
    '經文（太 12:18–21）：「看哪，我的僕人，我所揀選、所親愛、心裡所喜悅的；我要將我的靈賜給他，他必將公理傳給外邦。他不爭競，不喧嚷；街上也沒有人聽見他的聲音。壓傷的蘆葦，他不折斷；將殘的燈火，他不吹滅，等他施行公理，叫公理得勝。外邦人都要仰望他的名。」': 'Scripture (Matthew 12:18–21, World English Bible (WEB)): “Behold, my servant whom I have chosen, my beloved in whom my soul is well pleased. I will put my Spirit on him. He will proclaim justice to the nations. He will not strive, nor shout, neither will anyone hear his voice in the streets. He won\'t break a bruised reed. He won\'t quench a smoking flax, until he leads justice to victory. In his name, the nations will hope.”',
    '經文（太 12:19–20）：「他不爭競，不喧嚷；街上也沒有人聽見他的聲音。壓傷的蘆葦，他不折斷；將殘的燈火，他不吹滅，等他施行公理，叫公理得勝。」': 'Scripture (Matthew 12:19–20, World English Bible (WEB)): “He will not strive, nor shout, neither will anyone hear his voice in the streets. He won\'t break a bruised reed. He won\'t quench a smoking flax, until he leads justice to victory.”',
    '經文（太 12:20）：「壓傷的蘆葦，他不折斷；將殘的燈火，他不吹滅，等他施行公理，叫公理得勝。」': 'Scripture (Matthew 12:20, World English Bible (WEB)): “He won\'t break a bruised reed. He won\'t quench a smoking flax, until he leads justice to victory.”',
    '您正在微信中開啟': 'You’re opening this page in WeChat',
    '步驟 1': 'Step 1',
    '步驟 2': 'Step 2',
    '步驟 3': 'Step 3',
    '點右上角「⋯」': 'Tap “⋯” in the top-right corner.',
    '選「在瀏覽器中開啟」（iPhone 選 Safari，安卓選 Chrome）': 'Choose “Open in Browser” (Safari on iPhone, Chrome on Android).',
    '在瀏覽器中重新點「安裝」→「加到主畫面」': 'In the browser, tap “Install” again, then “Add to Home Screen.”',
    '或用手機相機直接掃描 QR code（不要用微信掃），會自動用系統瀏覽器開啟。': 'Or scan the QR code directly with your phone’s camera (not WeChat scanner) to open it automatically in the system browser.'
  };

  var messageSets = {
    'zh-Hant': {
      empty: '請先輸入要搜尋的主題、經文、帶領人或日期。',
      noneA: '找不到符合「', noneB: '」的週曆資料。',
      foundA: '找到 ', foundB: ' 筆週曆資料',
      homeOpen: '點擊展開本週查經內容', homeClose: '點擊收合本週查經內容',
      studyOpen: '點擊展開完整查經內容', studyClose: '點擊收合完整查經內容',
      answerShow: '顯示答案', answerHide: '隱藏答案',
      answersShowAll: '顯示全部答案', answersHideAll: '隱藏全部答案'
    },
    'zh-Hans': {
      empty: '请先输入要搜索的主题、经文、带领人或日期。',
      noneA: '找不到符合“', noneB: '”的周历资料。',
      foundA: '找到 ', foundB: ' 笔周历资料',
      homeOpen: '点击展开本周查经内容', homeClose: '点击收合本周查经内容',
      studyOpen: '点击展开完整查经内容', studyClose: '点击收合完整查经内容',
      answerShow: '显示答案', answerHide: '隐藏答案',
      answersShowAll: '显示全部答案', answersHideAll: '隐藏全部答案'
    },
    'en': {
      empty: 'Enter a topic, Scripture passage, leader, or date to search.',
      noneA: 'No calendar entries match “', noneB: '.”',
      foundA: 'Found ', foundB: ' calendar entries',
      homeOpen: 'Tap to expand this week’s study', homeClose: 'Tap to collapse this week’s study',
      studyOpen: 'Tap to expand the full study', studyClose: 'Tap to collapse the full study',
      answerShow: 'Show Answers', answerHide: 'Hide Answers',
      answersShowAll: 'Show All Answers', answersHideAll: 'Hide All Answers'
    }
  };

  var textRecords = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      var parent = node.parentElement;
      if (!parent || parent.closest('script, style, [data-no-i18n], #today-date, #meeting-date-label, #local-meeting-date-label')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var textNode;
  while ((textNode = walker.nextNode())) {
    textRecords.push({ node: textNode, original: textNode.nodeValue.trim() });
  }

  var attributeRecords = [];
  Array.prototype.forEach.call(document.querySelectorAll('[aria-label], [alt], [placeholder]'), function (element) {
    ['aria-label', 'alt', 'placeholder'].forEach(function (name) {
      if (element.hasAttribute(name) && !element.closest('[data-no-i18n]')) {
        attributeRecords.push({ element: element, name: name, original: element.getAttribute(name) });
      }
    });
  });

  function translate(value, lang) {
    if (lang === 'zh-Hant') return value;
    if (lang === 'zh-Hans') return toSimplified(value);
    if (english && english[value]) return english[value];
    var question = value.match(/^第\s*(\d+)\s*題$/);
    if (question) return 'Question ' + question[1];
    return value;
  }

  function replaceText(record, lang) {
    var raw = record.node.nodeValue;
    var leading = (raw.match(/^\s*/) || [''])[0];
    var trailing = (raw.match(/\s*$/) || [''])[0];
    record.node.nodeValue = leading + translate(record.original, lang) + trailing;
  }

  function renderDates() {
    var now = new Date();
    var locale = currentLang === 'en' ? 'en-US' : currentLang;
    var todayLabel;
    if (currentLang === 'en') {
      todayLabel = 'Today is ' + new Intl.DateTimeFormat(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(now);
    } else {
      todayLabel = (currentLang === 'zh-Hans' ? '今天是' : '今天是') + new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(now).replace(/\s/g, '');
    }
    document.getElementById('today-date').textContent = todayLabel;

    var zone = 'America/Los_Angeles';
    function zoneParts(date, timeZone) {
      var parts = new Intl.DateTimeFormat('en-CA', { timeZone: timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
      var values = {};
      parts.forEach(function (part) { if (part.type !== 'literal') values[part.type] = part.value; });
      return { year: Number(values.year), month: Number(values.month), day: Number(values.day), hour: Number(values.hour), minute: Number(values.minute) };
    }
    function zonedDate(year, month, day, hour, minute, timeZone) {
      var target = Date.UTC(year, month - 1, day, hour, minute);
      var instant = target;
      for (var i = 0; i < 3; i += 1) {
        var actual = zoneParts(new Date(instant), timeZone);
        instant += target - Date.UTC(actual.year, actual.month - 1, actual.day, actual.hour, actual.minute);
      }
      return new Date(instant);
    }
    var bay = zoneParts(now, zone);
    var friday = new Date(Date.UTC(bay.year, bay.month - 1, bay.day));
    friday.setUTCDate(friday.getUTCDate() + ((5 - friday.getUTCDay() + 7) % 7));
    var month = friday.getUTCMonth() + 1;
    var day = friday.getUTCDate();
    var meeting = zonedDate(friday.getUTCFullYear(), month, day, 19, 0, zone);
    var meetingLabel = document.getElementById('meeting-date-label');
    if (meetingLabel) {
      if (currentLang === 'en') {
        meetingLabel.textContent = 'Fridays at 7:00 PM (San Francisco Bay Area time)';
      } else if (currentLang === 'zh-Hans') {
        meetingLabel.textContent = '周五晚上 7:00（美国旧金山湾区时间）';
      } else {
        meetingLabel.textContent = '週五晚上 7:00（美國舊金山灣區時間）';
      }
    }
    var browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    var localRow = document.getElementById('local-meeting-time');
    var localLabel = document.getElementById('local-meeting-date-label');
    if (localRow && localLabel && browserZone && browserZone !== zone) {
      localLabel.textContent = new Intl.DateTimeFormat(locale, { timeZone: browserZone, month: currentLang === 'en' ? 'long' : 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).format(meeting);
      localRow.hidden = false;
    } else if (localRow) {
      localRow.hidden = true;
    }
  }

  function updateToggleHints() {
    var messages = messageSets[currentLang];
    Array.prototype.forEach.call(document.querySelectorAll('.study-toggle'), function (button) {
      var hint = button.querySelector('.study-toggle-hint');
      if (!hint) return;
      var expanded = button.getAttribute('aria-expanded') === 'true';
      var home = button.classList.contains('home-study-toggle');
      hint.textContent = home ? (expanded ? messages.homeClose : messages.homeOpen) : (expanded ? messages.studyClose : messages.studyOpen);
    });
  }

  function updateAnswerLabels() {
    var messages = messageSets[currentLang];
    Array.prototype.forEach.call(document.querySelectorAll('.answer-toggle'), function (button) {
      button.textContent = button.getAttribute('aria-expanded') === 'true' ? messages.answerHide : messages.answerShow;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.answers-toggle-all'), function (button) {
      var block = button.closest('.study-block');
      var answers = block ? block.querySelectorAll('.question-list .answer-content') : [];
      var allVisible = answers.length && Array.prototype.every.call(answers, function (answer) { return !answer.hidden; });
      button.textContent = allVisible ? messages.answersHideAll : messages.answersShowAll;
      button.setAttribute('aria-expanded', String(Boolean(allVisible)));
    });
  }

  function setupAnswerControls() {
    var answerNumber = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.qa-label'), function (label) {
      if (label.textContent.trim() !== '答案：') return;
      var answer = label.parentElement;
      if (!answer || answer.classList.contains('answer-content')) return;
      answerNumber += 1;
      answer.id = 'study-answer-' + answerNumber;
      answer.classList.add('answer-content');
      answer.hidden = true;

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-toggle';
      button.setAttribute('aria-controls', answer.id);
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', function () {
        var willShow = answer.hidden;
        answer.hidden = !willShow;
        button.setAttribute('aria-expanded', String(willShow));
        updateAnswerLabels();
      });
      answer.parentNode.insertBefore(button, answer);
    });

    Array.prototype.forEach.call(document.querySelectorAll('.study-block .question-list'), function (list, index) {
      var block = list.closest('.study-block');
      var heading = block && block.querySelector('h3');
      if (!block || !heading || !list.querySelector('.answer-content')) return;
      var toolbar = document.createElement('div');
      toolbar.className = 'answers-toolbar';
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'answers-toggle-all';
      button.setAttribute('aria-controls', list.id || ('study-question-list-' + (index + 1)));
      if (!list.id) list.id = 'study-question-list-' + (index + 1);
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', function () {
        var answers = list.querySelectorAll('.answer-content');
        var shouldShow = Array.prototype.some.call(answers, function (answer) { return answer.hidden; });
        Array.prototype.forEach.call(answers, function (answer) {
          answer.hidden = !shouldShow;
          var toggle = list.querySelector('[aria-controls="' + answer.id + '"]');
          if (toggle) toggle.setAttribute('aria-expanded', String(shouldShow));
        });
        updateAnswerLabels();
      });
      toolbar.appendChild(button);
      heading.insertAdjacentElement('afterend', toolbar);
    });
    updateAnswerLabels();
  }

  function applyLanguage(lang) {
    if (lang === 'en' && !english) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.style.setProperty('--question-prefix', lang === 'en' ? '"Question "' : (lang === 'zh-Hans' ? '"第 "' : '"第 "'));
    document.documentElement.style.setProperty('--question-suffix', lang === 'en' ? '""' : (lang === 'zh-Hans' ? '" 题"' : '" 題"'));
    textRecords.forEach(function (record) { replaceText(record, lang); });
    attributeRecords.forEach(function (record) {
      var next = lang === 'en' ? (attributeEnglish[record.original] || (english && english[record.original]) || record.original) : (lang === 'zh-Hans' ? toSimplified(record.original) : record.original);
      record.element.setAttribute(record.name, next);
    });
    document.title = lang === 'en' ? 'Friday Bible Study' : (lang === 'zh-Hans' ? '周五查经' : '週五查經');
    Array.prototype.forEach.call(document.querySelectorAll('.language-button'), function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang));
    });
    renderDates();
    updateToggleHints();
    updateAnswerLabels();
  }

  function chooseLanguage(lang) {
    function finish() {
      history.replaceState(null, '', location.pathname + location.search + '#lang=' + lang);
      applyLanguage(lang);
    }
    if (lang === 'en' && !english) {
      loadEnglish().then(finish);
    } else {
      finish();
    }
  }

  var englishPromise;
  function loadEnglish() {
    if (!englishPromise) {
      englishPromise = fetch('assets/en.json').then(function (response) {
        if (!response.ok) throw new Error('English translation file could not be loaded.');
        return response.json();
      }).then(function (data) {
        Object.keys(webScripture).forEach(function (key) { data[key] = webScripture[key]; });
        english = data;
        return data;
      });
    }
    return englishPromise;
  }

  Array.prototype.forEach.call(document.querySelectorAll('.language-button'), function (button) {
    button.addEventListener('click', function () { chooseLanguage(button.getAttribute('data-lang')); });
  });

  document.querySelectorAll('.study-toggle').forEach(function (button) {
    button.addEventListener('click', function () { updateToggleHints(); });
  });

  document.querySelectorAll('.nav-link[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      document.querySelectorAll('.nav-link').forEach(function (item) { item.removeAttribute('aria-current'); });
      link.setAttribute('aria-current', 'page');
      var target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', location.pathname + location.search + '#lang=' + currentLang);
    }, true);
  });

  function normalizeSearch(value) {
    return value.toLocaleLowerCase(currentLang === 'en' ? 'en' : currentLang).replace(/\s+/g, '');
  }
  document.getElementById('search-form').addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    var input = document.getElementById('search-input');
    var query = normalizeSearch(input.value.trim());
    var result = document.getElementById('search-result');
    var messages = messageSets[currentLang];
    result.replaceChildren();
    if (!query) {
      result.textContent = messages.empty;
      input.focus();
      return;
    }
    var matches = Array.prototype.filter.call(document.querySelectorAll('.schedule-item'), function (item) {
      return normalizeSearch(item.innerText + ' ' + (item.dataset.search || '')).indexOf(query) !== -1;
    });
    if (!matches.length) {
      result.textContent = messages.noneA + input.value.trim() + messages.noneB;
      return;
    }
    var summary = document.createElement('p');
    summary.className = 'result-summary';
    summary.textContent = messages.foundA + matches.length + messages.foundB;
    result.appendChild(summary);
    var list = document.createElement('ul');
    list.className = 'result-list';
    matches.forEach(function (item) {
      var row = document.createElement('li');
      var date = document.createElement('time');
      date.dateTime = item.querySelector('time').dateTime;
      date.textContent = item.querySelector('time').textContent;
      var detail = document.createElement('span');
      detail.textContent = item.querySelector('.schedule-topic').innerText.replace(/\n/g, ' · ');
      row.appendChild(date);
      row.appendChild(detail);
      list.appendChild(row);
    });
    result.appendChild(list);
  }, true);

  window.addEventListener('hashchange', function () {
    var lang = (location.hash.match(/(?:^#|&)lang=(zh-Hant|zh-Hans|en)(?:&|$)/) || [])[1];
    if (lang && lang !== currentLang) chooseLanguage(lang);
  });

  setupAnswerControls();

  if (currentLang === 'en') {
    loadEnglish().then(function () { applyLanguage('en'); });
  } else {
    applyLanguage(currentLang);
    loadEnglish();
  }
}());
