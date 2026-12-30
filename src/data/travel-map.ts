interface Stop {
  name: string;
  guide?: string;
  official?: string;
  stay: string;
  access: string;
  admission: string;
  detail: string;
}

interface Route {
  id: string;
  label: string;
  theme: string;
  duration: string;
  span: string;
  summary: string;
  plan: string;
  stops: Stop[];
}

const parkInfo = 'https://www.city.mito.lg.jp/site/senbako/4710.html';
const parkSpots = 'https://www.city.mito.lg.jp/site/senbako/56993.html';

export const routes: Route[] = [
  {
    id: 'history', label: 'A', theme: '歴史・文化', duration: '2〜3時間',
    span: '水戸駅北口 → 水戸城跡 → 水戸駅北口',
    summary: '水戸藩ゆかりの社、藩校、城跡を徒歩でつなぐ。初めての水戸なら、午前中に三の丸へ。',
    plan: '弘道館が閉まる年末は、東照宮と大手門を中心に。社寺では参拝の列を避けて立ち止まり、城跡周辺では学校敷地に入らず公開歩道を使います。大手門から北口へは徒歩約10分。',
    stops: [
      {
        name: '水戸東照宮', guide: '/nearby/toshogu/', official: 'https://mitokoumon.com/facility/historic/toshogu/',
        stay: '午前・15〜25分', access: '水戸駅北口から徒歩約5〜10分。',
        admission: '参拝無料。参拝と授与所の時間は公式案内を確認。',
        detail: '宮下銀座側の入口から高台の境内へ。神事中は案内に従います。',
      },
      {
        name: '弘道館', guide: '/nearby/kodokan/', official: 'https://kodokan-ibaraki.jp/',
        stay: '午前・45〜60分', access: '東照宮から駅北側の公道を通り徒歩約10〜15分。',
        admission: '一般420円。通常9時開館。閉館は季節で16時30分または17時。12月29〜31日休館。',
        detail: '正庁や至善堂を見てから、正門へ戻って大手門に向かいます。',
      },
      {
        name: '水戸城跡・大手門', guide: '/nearby/mitojoato/', official: 'https://www.city.mito.lg.jp/site/kankouinfo/28328.html',
        stay: '日中・20〜35分', access: '弘道館の正門前から徒歩約1分。',
        admission: '大手門は無料、24時間見学可。',
        detail: '復元された門と土塁の関係を見て、二の丸の公開歩道を短く往復します。',
      },
    ],
  },
  {
    id: 'nature', label: 'B', theme: '自然観察', duration: '半日・3時間半〜5時間',
    span: '赤塚駅北口 → 大塚町の池 → 森林公園 → 赤塚駅北口',
    summary: '西郊の池と雑木林を巡る。冬の水鳥、春の芽吹きなど、一つの季節でも環境の違いが見えてきます。',
    plan: '池から森林公園への移動と帰りの便を先に決めます。森林公園への往復は赤塚駅北口からバス約30分と停留所から徒歩約20分が目安。3か所を回る日は車か事前手配したタクシーが組みやすく、成就院池公園には専用駐車場がないため、駐車場所を確保できない場合はバスを利用します。',
    stops: [
      {
        name: '大塚池公園', guide: '/nearby/otsukaike/', official: 'https://www.city.mito.lg.jp/site/park/88249.html',
        stay: '朝・30〜50分', access: '赤塚駅北口から大塚方面のバスで「大塚池の端」へ、停留所から公道を徒歩。',
        admission: '無料、24時間利用可。',
        detail: '周囲約2.6km。次の池へ進むなら北西側の園路を短く往復し、水鳥は離れた場所から観察します。',
      },
      {
        name: '成就院池公園', guide: '/nearby/jojuinikekouen/', official: 'https://mitokoumon.com/facility/park/jojuinikekouen/',
        stay: '午前・20〜30分', access: '大塚池公園から公道を徒歩約15〜30分の目安。赤塚駅から個別に来るなら「双葉台団地入口」下車、徒歩約5分。',
        admission: '無料。専用駐車場なし。',
        detail: '池の草地や湿った場所は園路から眺め、草の中や護岸には入りません。',
      },
      {
        name: '水戸市森林公園', guide: '/nearby/shinrinkoen/', official: 'https://www.city.mito.lg.jp/site/kankouinfo/28544.html',
        stay: '午前遅め〜午後早め・60〜90分', access: '成就院池公園周辺から車・予約タクシーで約15〜30分。',
        admission: '入園無料。4〜9月は6〜19時、10〜3月は8時30分〜17時15分。',
        detail: '森の交流センター周辺を基点に、開放中の園路を短く往復。強風や大雨のあとは林に入らず、閉鎖や迂回の掲示を優先します。',
      },
    ],
  },
  {
    id: 'lake', label: 'C', theme: '湖畔・水景', duration: '2時間半〜3時間半',
    span: '水戸駅南口 → 千波湖東岸 → 西岸',
    summary: '海岸の代わりに、水戸の街と水面が近い千波湖へ。東側から西へ、一周を足さずに見晴らしの変化を楽しみます。',
    plan: '美術館の休館日なら鑑賞分を湖畔の散歩に充てます。西岸で終えたら、駅へは徒歩約25〜35分を見込むか、「千波湖」停留所の水戸駅方面の便を確認。デッキに立ち入り規制がある日は園路側で折り返します。',
    stops: [
      {
        name: '千波湖東岸（桜川沿いの入口）', guide: '/walking-course/', official: parkInfo,
        stay: '午前〜午後早め・15〜25分', access: '水戸駅南口から桜川沿いの歩道を徒歩約15分。',
        admission: '湖畔の園路は無料、24時間利用可。日中の散策を推奨。',
        detail: '東岸から湖の奥行きを眺めます。遊歩道では通行の流れから外れて写真を撮ります。',
      },
      {
        name: '茨城県近代美術館', guide: '/nearby/modernart_museum/', official: 'https://www.modernart.museum.ibk.ed.jp/',
        stay: '開館日の午前〜午後早め・45〜70分', access: '東岸の入口から公道を通って徒歩約5〜15分。',
        admission: '展覧会により有料。通常9時30分〜17時、入館は16時30分まで。休館・日時指定の有無は展覧会案内を確認。',
        detail: '湖畔に面する建物と、開催中の展示を一緒に。先に展示日程を見てから散歩の開始時刻を決めます。',
      },
      {
        name: '千波湖畔の親水デッキ', guide: '/things-to-do/', official: parkSpots,
        stay: '午後〜日没前・15〜30分', access: '美術館から南岸の公開園路を西へ徒歩約20〜30分。',
        admission: 'デッキ利用無料。天候や現地の立ち入り案内を優先。',
        detail: '好文cafe前のデッキから湖と市街を一緒に眺めます。濡れた床や水際では足元に注意します。',
      },
    ],
  },
  {
    id: 'family', label: 'D', theme: '親子', duration: '1時間半〜2時間半',
    span: '千波湖西岸・D51周辺 → 少年の森',
    summary: '機関車と遊具を組み合わせる西岸の短いコース。子どもの年齢や路面に合わせ、丘へ上るかを現地で決められます。',
    plan: '西岸へは水戸駅北口から「千波湖」までバス約15分が目安。雨上がりは丘の遊具を省き、西岸だけで折り返せます。湖畔では水際から離れ、大人が子どものそばに付きます。遊具の対象年齢・利用停止表示を確認してください。',
    stops: [
      {
        name: 'デゴイチ（D51 515）', official: parkSpots,
        stay: '午前・10〜20分', access: '「千波湖」停留所から湖畔をD51駐車場方面へ徒歩約5〜10分。',
        admission: '屋外展示の外観は無料。柵や掲示の外から見学。',
        detail: '車輪や連結部分を外から見て、貨物列車の大きさを比べます。',
      },
      {
        name: '児童広場（D51駐車場そば）', guide: '/things-to-do/', official: 'https://www.ibarakiguide.jp/spot.php?code=667&mode=detail',
        stay: '午前・20〜35分', access: 'デゴイチから隣接する広場へ徒歩約1〜5分。',
        admission: '無料。遊具は現地の掲示に従う。',
        detail: '湖畔側の遊び場でひと休み。未就学児と一緒なら、ここを折り返し地点にしやすいです。',
      },
      {
        name: '少年の森', official: 'https://www.ibarakiguide.jp/spot.php?code=1453&mode=detail',
        stay: '午前〜午後早め・35〜60分', access: '児童広場近くの入口から丘の園路を徒歩約5〜15分。上り坂あり。',
        admission: '屋外広場は無料。遊具の利用可否は掲示を確認。',
        detail: '森の大型遊具へ。ベビーカーで坂や凹凸が気になる日は西岸側へ戻ります。',
      },
    ],
  },
  {
    id: 'countryside', label: 'E', theme: '里山・郊外', duration: '半日・3〜4時間',
    span: '内原駅 → 有賀・牛伏 → 内原駅（駅発着）',
    summary: '春にカタクリが咲く林と古墳群、内原の郷土史をつなぐ。JRで水戸駅から日帰りできます。',
    plan: '水戸駅から内原駅はJR常磐線で約10〜15分。駅からは車か往路・復路を事前に相談したタクシーが便利。花の見頃は年で変わるため、開花期以外は古墳と資料館に時間を回します。大雨や積雪時は斜面に入らず、現地の通行規制に従います。',
    stops: [
      {
        name: 'かたくりの里公園', guide: '/nearby/katakurinosato/', official: 'https://mitokoumon.com/facility/park/katakurinosato/',
        stay: '午前・20〜35分', access: '内原駅からタクシー約10分。駅から歩く場合は観光協会の案内で約1時間。',
        admission: '散策無料。',
        detail: 'カタクリは春の短い時期に咲きます。園路から観察し、ロープ内や濡れた斜面に入りません。',
      },
      {
        name: 'くれふしの里古墳公園', guide: '/nearby/kurefushi/', official: 'https://www.city.mito.lg.jp/site/education/1767.html',
        stay: '午前遅め〜午後早め・35〜60分', access: '有賀町から牛伏町へ、車・手配したタクシーで約5〜15分の目安。',
        admission: '公園無料。はに丸タワーは4〜9月9〜17時、10〜3月9〜16時。1月1〜3日は塔に入れません。',
        detail: '入口の案内図と墳丘の形を見比べます。階段やタワーが閉まっている場合は園路から見学します。',
      },
      {
        name: '水戸市内原郷土史義勇軍資料館', guide: '/nearby/giyuugunshiryokan/', official: 'https://www.city.mito.lg.jp/site/education/73425.html',
        stay: '午後早め・35〜55分', access: '古墳公園から内原駅周辺へ車・タクシーで約10〜20分。見学後は内原駅へ徒歩約15分。',
        admission: '入館無料、9時〜16時45分。月曜（祝日の場合は火曜）と年末年始は休館。',
        detail: '内原の郷土史と旧訓練所に関する資料を読み、日輪兵舎は公開範囲から見学します。',
      },
    ],
  },
];

export const faq = [
  {
    question: '初めてで半日しかないときは、どのコースがいいですか？',
    answer: '水戸らしい景色を優先するなら湖畔・水景コース。東岸から西岸へ進むだけでも約1〜1時間半で、展示を加えるなら2時間半以上を見込みます。藩校や城跡が目的なら水戸駅北口の歴史・文化コースが便利です。',
  },
  {
    question: '車なしでも回れますか？',
    answer: '歴史・文化と湖畔・水景は水戸駅から徒歩で回れます。親子コースは西岸へのバスが便利です。自然観察と里山・郊外は、特に帰りの便と停留所からの徒歩区間を確認し、難しければ行き先を絞るかタクシーを手配してください。',
  },
  {
    question: '梅、桜、水鳥はいつ見に行くのがおすすめですか？',
    answer: '偕楽園の梅は例年冬の終わりから早春、千波湖畔の桜は春、大塚池の水鳥観察は冬が目安です。開花や飛来は毎年異なります。桜の時期は日中の混雑を避けて朝に歩き、水鳥には近づかず餌を与えません。',
  },
  {
    question: 'ベビーカーで湖畔を歩けますか？',
    answer: '千波湖の舗装園路は短い往復に向いています。西岸の児童広場までを目安にし、少年の森の坂道や雨で滑りやすい区間は当日の路面と案内を見て判断してください。',
  },
];
