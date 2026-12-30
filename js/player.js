/**
 * yuruimukun Music Player
 * HLS.js based streaming player with genre filter
 */

(function () {
  'use strict';

  const PLAYLIST = [
    {
      id: 'akan',
      title: 'akan',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '期間限定公開：2026年7月16日 23:00まで',
      artwork: '/images/tracks/akan.png',
      expiresAt: '2026-07-16T23:00:00+09:00',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/akan/playlist.m3u8',
    },
    {
      id: 'hai',
      title: 'hai',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/hai/playlist.m3u8',
    },
    {
      id: 'Danmaku',
      title: '弾幕',
      artist: 'yuruimukun',
      genre: 'aki-music',
      description: '弾幕シューティングゲームをイメージした疾走感のあるエレクトロニック曲。高速で飛び交う弾幕のような電子音と、緊張感のあるビートが特徴です。ゲーム中のBGMや、集中力を高めたい作業時に。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/Danmaku/playlist.m3u8',
    },
    {
      id: 'Marron battle',
      title: 'マロンバトル',
      artist: 'yuruimukun',
      genre: 'aki-music',
      description: '栗をテーマにした秋らしい戦闘曲。可愛らしさと緊張感が同居する不思議なバランスが特徴。秋の収穫祭のような賑やかさを感じられる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/Marron battle/playlist.m3u8',
    },
    {
      id: 'ninja',
      title: '忍者',
      artist: 'yuruimukun',
      genre: 'aki-music',
      description: '忍者の静かな足音と素早い動きをイメージした和風エレクトロニック。闇夜を駆け抜けるような疾走感と、息を潜めるような静寂が交互に訪れます。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/ninja/playlist.m3u8',
    },
    {
      id: 'meitantei',
      title: '名探偵',
      artist: 'yuruimukun',
      genre: 'bgm',
      description: 'ミステリアスな雰囲気漂う探偵風BGM。謎解きの場面や、考え事をしながらの作業に。少しコミカルな要素も含んだ親しみやすい曲調です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/meitantei/playlist.m3u8',
    },
    {
      id: 'nekokan',
      title: 'ねこかん',
      artist: 'yuruimukun',
      genre: 'bgm',
      description: '猫の完璧さを表現した曲。のんびりとした猫の日常と、時折見せる俊敏な動きを音楽で表現。猫好きな方に捧げる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/nekokan/playlist.m3u8',
    },
    {
      id: 'battle',
      title: 'バトル',
      artist: 'yuruimukun',
      genre: 'game-bgmfuu',
      description: 'ゲームの戦闘シーンを想起させるアップテンポな曲。緊張感のあるビートと盛り上がるメロディで、集中力を高めたい時に最適です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/battle/playlist.m3u8',
    },
    {
      id: 'kokokokomebattle',
      title: 'コココココメバトル',
      artist: 'yuruimukun',
      genre: 'game-bgmfuu',
      description: 'コメバトルの激しさを表現したコミカルかつ熱い戦闘曲。連続する「ココココ」というリズムが印象的。ゲーム実況やテンションを上げたい時に。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/kokokokomebattle/playlist.m3u8',
    },
    {
      id: 'komebattle',
      title: 'コメバトル',
      artist: 'yuruimukun',
      genre: 'game-bgmfuu',
      description: 'お米をめぐる壮大なバトルをイメージした曲。日本の主食への敬意を込めた、ユーモラスながらも本格的な戦闘BGMです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/komebattle/playlist.m3u8',
    },
    {
      id: 'odoro-',
      title: '踊ろう',
      artist: 'yuruimukun',
      genre: 'game-bgmfuu',
      description: '「踊ろう」をテーマにした楽しいダンスミュージック。体が自然と動き出すようなリズムで、気分を上げたい時にぴったりです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/odoro-/playlist.m3u8',
    },
    {
      id: 'acid',
      title: 'アシッド',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '歪んだギターサウンドが特徴的なアシッドロック風の楽曲。サイケデリックな音の波に身を任せて、非日常的な音楽体験を。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/acid/playlist.m3u8',
    },
    {
      id: 'kitsune-punk',
      title: '狐パンク',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '歪んだギターと太いベース、少し荒いライブ感を前に出したギターパンク曲。ラフな熱量と抜けの良い輪郭が同居する、狐のように鋭く走る一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/kitsune-punk/playlist.m3u8',
    },
    {
      id: 'atsu',
      title: 'あつ',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '暑い夏の日を思わせる熱いギターサウンド。汗をかきながら弾いているような生々しいエネルギーが伝わる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/atsu/playlist.m3u8',
    },
    {
      id: 'BINGO',
      title: 'ビンゴ',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: 'ビンゴゲームの興奮とワクワク感を表現したポップなギター曲。当たりが出そうな期待感に満ちたメロディをお楽しみください。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/BINGO/playlist.m3u8',
    },
    {
      id: 'neko car',
      title: 'ねこカー',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '猫がドライブしている様子をイメージした軽快なギター曲。窓から入る風と、自由気ままな猫の姿が浮かぶ爽やかなサウンドです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/neko car/playlist.m3u8',
    },
    {
      id: 'sekaizora',
      title: 'せかいぞら',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '世界中の空をつなぐような壮大なギターサウンド。どこまでも広がる青空をイメージした、開放感あふれる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/sekaizora/playlist.m3u8',
    },
    {
      id: 'yuruimukun-beat1',
      title: 'ゆるいむくん・ビート 1',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: 'ゆるいむくんらしさ全開のビート曲。ゆるさとかっこよさを両立した独自のグルーヴで、作業用BGMとしても最適です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yuruimukun-beat1/playlist.m3u8',
    },
    {
      id: 'yuruimukun-beat2',
      title: 'ゆるいむくん・ビート 2',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: 'yuruimukun-beat1に続く第二弾。より洗練されたビートと、少しメロウな雰囲気が特徴。夕暮れ時の作業にぴったりです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yuruimukun-beat2/playlist.m3u8',
    },
    {
      id: 'travel-manul-nekosan',
      title: '旅するマヌルネコさん',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: 'マヌルネコの旅をテーマにしたギター曲。広大な草原を悠々と歩くマヌルネコの姿が目に浮かぶ、冒険心をくすぐる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/travel-manul-nekosan/playlist.m3u8',
    },
    {
      id: 'negai',
      title: 'ねがい',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '空と街をテーマにしたギター曲。都会の空を見上げた時の開放感と、街の喧騒が交差する情景を表現した一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/negai/playlist.m3u8',
    },
    {
      id: 'meow',
      title: 'ミャオ',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '猫の鳴き声を思わせるフレーズが印象的なギター曲。ゆるいノリと軽快なリズムで、散歩や作業に合う一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/meow/playlist.m3u8',
    },
    {
      id: 'atawo',
      title: 'あたを',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: 'アコースティックギターの温かみある音色が心地よい一曲。指先から紡ぎ出される素朴なメロディで、穏やかなひとときを。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/atawo/playlist.m3u8',
    },
    {
      id: 'awafuki',
      title: 'あわふき',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '泡のように軽やかで儚いアコースティック曲。クリーントーンのギターが奏でる透明感のあるサウンドをお楽しみください。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/awafuki/playlist.m3u8',
    },
    {
      id: 'band CatsF',
      title: 'バンド・キャッツF',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '猫たちのバンドをイメージしたアコースティック曲。自由気ままに演奏する猫たちの姿が目に浮かぶ、ほのぼのとした一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/band CatsF/playlist.m3u8',
    },
    {
      id: 'forest session',
      title: 'フォレスト・セッション',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '森の中でのセッションをイメージしたナチュラルなサウンド。木漏れ日の中で奏でられる穏やかなギターの調べをお楽しみください。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/forest session/playlist.m3u8',
    },
    {
      id: 'sakana',
      title: 'さかな',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '魚が泳ぐ様子を表現したゆらゆらとしたアコースティック曲。水の中を漂うような心地よさで、リラックスタイムにおすすめです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/sakana/playlist.m3u8',
    },
    {
      id: 'SUNMA',
      title: 'さんま',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '秋刀魚への愛を込めたアコースティック曲。秋の味覚を思い出しながら聴きたい、どこか懐かしい温かみのある一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/SUNMA/playlist.m3u8',
    },
    {
      id: 'yabimi',
      title: 'やびみ',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '夜の美しさをテーマにしたクリーンギター曲。静かな夜に一人で聴きたくなるような、繊細で美しいメロディです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yabimi/playlist.m3u8',
    },
    {
      id: 'sun-cafe',
      title: 'ハレカフェ',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/sun-cafe/playlist.m3u8',
    },
    {
      id: 'halloween-manul neko',
      title: 'ハロウィン・マヌルネコ',
      artist: 'yuruimukun',
      genre: 'halloween',
      description: 'ハロウィンとマヌルネコをテーマにした曲。ちょっと不気味だけど可愛らしい、ハロウィンの夜にぴったりの雰囲気です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/halloween-manul neko/playlist.m3u8',
    },
    {
      id: 'halloween-okataduke',
      title: 'ハロウィン・おかたづけ',
      artist: 'yuruimukun',
      genre: 'halloween',
      description: 'ハロウィンが終わった後のお片付けをイメージ。少し寂しげだけど前向きな気持ちになれる、季節の変わり目の一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/halloween-okataduke/playlist.m3u8',
    },
    {
      id: 'MIKAN NEKOSAN',
      title: 'みかんねこさん',
      artist: 'yuruimukun',
      genre: 'halloween',
      description: 'みかんと猫さんをテーマにしたハロウィン曲。オレンジ色の暖かみと猫の気まぐれさが織りなす不思議な世界観をお楽しみください。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/MIKAN NEKOSAN/playlist.m3u8',
    },
    {
      id: 'kelt',
      title: 'ケルト',
      artist: 'yuruimukun',
      genre: 'kelt',
      description: 'ケルト音楽をベースにしたファンタジックな一曲。緑の丘と古い伝説を思わせる、どこか懐かしい異国の音楽体験を。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/kelt/playlist.m3u8',
    },
    {
      id: 'ie-cafe',
      title: '家カフェ',
      artist: 'yuruimukun',
      genre: 'lofi',
      description: '家でカフェ気分を味わえるLo-Fi曲。コーヒーの香りと午後の光を感じながら、ゆったりとした時間を過ごせます。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/ie-cafe/playlist.m3u8',
    },
    {
      id: 'neko-cafe',
      title: 'ねこカフェ',
      artist: 'yuruimukun',
      genre: 'lofi',
      description: '猫カフェにいるような癒しのLo-Fi曲。猫たちに囲まれてくつろぐ幸せな時間をイメージした、心温まるサウンドです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/neko-cafe/playlist.m3u8',
    },
    {
      id: 'oyasumi',
      title: 'おやすみ',
      artist: 'yuruimukun',
      genre: 'lofi',
      description: '一日の終わりに聴きたい穏やかな曲。柔らかな音色が心を落ち着かせ、ゆったりとした眠りへと誘います。夜のリラックスタイムにおすすめです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/oyasumi/playlist.m3u8',
    },
    {
      id: 'tomoshibi',
      title: 'ともしび',
      artist: 'yuruimukun',
      genre: 'lofi',
      description: '小さな灯火のような温かみのあるメロディ。暗闘の中でほのかに光る希望をイメージした、心に寄り添う優しい一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tomoshibi/playlist.m3u8',
    },
    {
      id: 'umi-cafe',
      title: '海カフェ',
      artist: 'yuruimukun',
      genre: 'guitar-aco or clean',
      description: '海辺のカフェをイメージして作った、夏の疲れと喜びを表現したアコースティックギター曲。波の音と潮風の気配を残しています。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/umi-cafe/playlist.m3u8',
    },
    {
      id: 'kitsuneko-zoku',
      title: 'きつねこ続',
      artist: 'yuruimukun',
      genre: 'wa',
      description: '静けさと余韻をゆっくり残していく和風ヒーリング曲。深夜や気持ちを落ち着けたい時間に向いた1曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/kitsuneko-zoku/playlist.m3u8',
    },
    {
      id: 'reverth going back',
      title: 'リバース・ゴーイング・バック',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: 'ケルトとLo-Fiを融合させた曲。過去への郷愁と前へ進む決意が交差する、感傷的でありながら前向きな楽曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/reverth going back/playlist.m3u8',
    },
    {
      id: 'revolutionary event',
      title: 'レボリューショナリー・イベント',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: '革命的な出来事をテーマにしたケルト風Lo-Fi。日常の中の小さな革命を祝うような、心躍るメロディをお楽しみください。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/revolutionary event/playlist.m3u8',
    },
    {
      id: 'runing culture',
      title: 'ランニング・カルチャー',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: '走り続ける文化をイメージしたケルト風Lo-Fi。伝統を守りながらも進化し続ける力強さを感じられる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/runing culture/playlist.m3u8',
    },
    {
      id: 'second of the world',
      title: 'セカンド・オブ・ザ・ワールド',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: '世界の二番目をテーマにした曲。一番ではないけれど大切な存在への賛歌。ケルトとLo-Fiの心地よい融合を堪能できます。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/second of the world/playlist.m3u8',
    },
    {
      id: 'yugudorasiru-1',
      title: 'ユグドラシル 1',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: 'ユグドラシルをテーマにしたケルト風Lo-Fiシリーズ第一弾。世界樹の根元で聴くような神秘的な雰囲気を感じてください。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yugudorasiru-1/playlist.m3u8',
    },
    {
      id: 'yugudorasiru-2',
      title: 'ユグドラシル 2',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: 'ユグドラシルシリーズ第二弾。世界樹の幹を登るような展開で、徐々に視界が開けていく感覚を音楽で表現しています。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yugudorasiru-2/playlist.m3u8',
    },
    {
      id: 'yugudorasiru-3',
      title: 'ユグドラシル 3',
      artist: 'yuruimukun',
      genre: 'lofi-kelt',
      description: 'ユグドラシルシリーズ完結編。世界樹の頂上から見渡す景色をイメージした、壮大でありながら穏やかなサウンドです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yugudorasiru-3/playlist.m3u8',
    },
    {
      id: 'picnic',
      title: 'ピクニック',
      artist: 'yuruimukun',
      genre: 'natsu-music',
      description: '晴れた日のピクニックをイメージした爽やかな夏曲。青空の下でお弁当を広げる幸せな瞬間を音楽にしました。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/picnic/playlist.m3u8',
    },
    {
      id: 'manji',
      title: '卍',
      artist: 'yuruimukun',
      genre: 'uta',
      description: '卍をテーマにした歌もの。東洋の神秘と現代的なサウンドが融合した、独特の世界観を持つボーカル曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/manji/playlist.m3u8',
    },
    {
      id: 'nekosan wa sugoi-uta',
      title: '猫さんはすごい（歌）',
      artist: 'yuruimukun',
      genre: 'uta',
      description: '猫さんのすごさを歌った曲。猫の魅力を余すことなく表現した、猫好き必聴のユーモラスで愛らしい歌ものです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/nekosan wa sugoi-uta/playlist.m3u8',
    },
    {
      id: 'nekosanka',
      title: 'ねこさんか（猫賛歌）',
      artist: 'yuruimukun',
      genre: 'uta',
      description: '猫への感謝と賛美を込めた力強い楽曲。画面の端で見つけた小さな命への想いを、疾走感のあるビートに乗せて歌い上げます。猫と共にある日常の尊さを感じられる一曲。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/uta/nekosanka/index.m3u8',
    },
    {
      id: 'mujun-sanka',
      title: '矛盾賛歌',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '矛盾をテーマにしたボカロ曲。相反するものが共存する世界を歌った、哲学的でありながらキャッチーな一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/mujun-sanka/playlist.m3u8',
    },
    {
      id: 'onnrei',
      title: '御礼',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: 'バーゲンセール、値札、猫、シャウトが入り乱れるカオスなメタル系ボカロ曲。勢いのある言葉とサウンドを楽しめる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/onnrei/playlist.m3u8',
    },
    {
      id: 'oumagadoki',
      title: '逢魔時',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '逢魔時をテーマにしたボカロ曲。夕暮れ時の不思議な空気感と、現実と幻想の境界を描いた妖しい一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/oumagadoki/playlist.m3u8',
    },
    {
      id: 'owatte-hajimatte',
      title: 'おわって・はじまって',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '終わりと始まりをテーマにしたボカロ曲。何かが終わることは新しい何かの始まり。前向きなメッセージを込めた楽曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/owatte-hajimatte/playlist.m3u8',
    },
    {
      id: 'wasure-oto',
      title: 'わすれおと',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '忘れられた音をテーマにしたボカロ曲。記憶の片隅に残る音の断片を集めたような、ノスタルジックで切ない一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/wasure-oto/playlist.m3u8',
    },
    {
      id: 'yoku',
      title: '欲',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '欲をテーマにしたボカロ曲。人間の持つ欲望と向き合い、その本質を問いかける深いメッセージ性を持った楽曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/yoku/playlist.m3u8',
    },
    {
      id: 'jibungajibunzyanainonara',
      title: '自分が自分じゃないのなら',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: '自分が自分じゃないのならというテーマのボカロ曲。自己のアイデンティティを問いかける、哲学的で感情的な一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/jibungajibunzyanainonara/playlist.m3u8',
    },
    {
      id: 'antinomy day',
      title: 'アンチノミー・デイ',
      artist: 'yuruimukun',
      genre: 'wa',
      description: '二律背反をテーマにした和風曲。相反する二つの真理が共存する日を描いた、哲学的で美しい和風サウンドです。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/antinomy day/playlist.m3u8',
    },
    {
      id: 'chirizakura',
      title: '散り桜',
      artist: 'yuruimukun',
      genre: 'wa',
      description: '散りゆく桜をテーマにした和風の楽曲。儚くも美しい桜吹雪の情景を、繊細なメロディで表現しています。春の終わりに聴きたい一曲。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/chirizakura/playlist.m3u8',
    },
    {
      id: 'oumagadoki-piano',
      title: '逢魔時 (piano)',
      artist: 'yuruimukun',
      genre: 'vocaloid',
      description: `yuruimukun 2025年の音楽活動を振り返ってのラストに流れる曲です。
逢魔時の本当のラストといったイメージで作りました。落下ノーツなどの音ゲー感も動画の方では感じられるのでそちらも是非です。`,
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/oumagadoki-piano/playlist.m3u8',
    },
    {
      id: 'breakbeats',
      title: 'ブレイクブレイクビーツ',
      artist: 'yuruimukun',
      genre: 'uta',
      description: 'ブレイクビーツのリズムにのせた歌もの。跳ねるビートと歌が絡み合う、体が動き出す一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/breakbeats/playlist.m3u8',
    },
    {
      id: 'run',
      title: 'ラン',
      artist: 'yuruimukun',
      genre: 'uta',
      description: '走ることをテーマにした歌もの。前へ前へと駆け出したくなるような疾走感と、静かな芯を持つボーカルが印象的な一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/run/playlist.m3u8',
    },
    {
      id: 'wakeup-nekosan',
      title: 'ウェイクアップ・ねこさんs',
      artist: 'yuruimukun',
      genre: 'guitar',
      description: '眠い猫さんを優しく起こすようなギター曲。ゆったりとした朝の空気感と、ほっこりする猫のモフモフ感が伝わる一曲です。',
      src: 'https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/wakeup-nekosan/playlist.m3u8',
    },
  
    {
      id: "marina",
      title: "マリーナ",
      artist: "yuruimukun",
      genre: "Celtic",
      description: "海辺の港町を意識しました。原曲参考は期間限定で配信しました。本当に素敵すぎて、どうしたらあんな曲が生まれるのか・・首をひねって地面に着くレベルです。\n\n今回意識したことは跳ねる三連、強めのスタッカート、民族楽器の生音感を参考にさせて頂きました。軽やかさの中に哀愁を織り込んだBGMにしました。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/marina/playlist.m3u8",
    },
    {
      id: "furikaeru",
      title: "振り返る",
      artist: "yuruimukun",
      genre: "guitar-aco or clean",
      description: "過ぎてきた時間を静かに見つめ直す、ギター中心のインスト曲。考えごとを整理したい夜や、落ち着いた作業時間に寄り添う一曲です。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/furikaeru/playlist.m3u8",
    },
    {
      id: "namaenomama",
      title: "名前のまま",
      artist: "yuruimukun",
      genre: "vocaloid",
      description: "名前のままを改めて考え直した楽曲です。少しでも温かい気持ちになってもらえれば幸いです。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/namaenomama/playlist.m3u8",
    },
    {
      id: "minatomati",
      title: "港町",
      artist: "yuruimukun",
      genre: "kelt",
      description: "港町で宿泊してる猫さん達です。夏のリゾートの時間を楽しんでもらえれば幸いです。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/minatomati/playlist.m3u8",
    },
    {
      id: "mizutabi",
      title: "水旅",
      artist: "yuruimukun",
      genre: "kelt",
      description: "猫さん達が小舟でいろんな場所を巡る旅です。少しでも涼しくなってもらえれば幸いです。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/mizutabi/playlist.m3u8",
    },
    {
      id: "dancing-nekos",
      title: "ダンシング・ネコズ",
      artist: "yuruimukun",
      genre: "meow",
      description: "南国の海辺の村で、猫たちがバンド演奏とダンスを楽しむ様子を描いたロックステディ風のインスト曲です。夏の風を感じながら、ゆったりと身体を揺らして楽しんでもらえれば幸いです。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/dancing-nekos/playlist.m3u8",
    },
    {
      id: "amazon",
      title: "アマゾン",
      artist: "yuruimukun",
      genre: "kelt",
      description: "笛の主旋律に撥弦楽器と幾重もの打楽器が重なる、Gマイナーのまま3度をぼかした響き、和音を相変わらず置きます。熱いけど少し涼しさも感じられるそんな気持ちになって頂けたら幸いです。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/amazon/playlist.m3u8",
    },
    {
      id: "dum-di-ka-dum-dum",
      title: "dum-di-ka-dum-dum",
      artist: "yuruimukun",
      genre: "uta",
      description: "歌詞は和太鼓の口唱歌そのもの。「dum」はドン（中太鼓）、「di」はディ（締太鼓）、「ka」はカ（囃子木）——太鼓の歌です。意味を持つ言葉はひとつも使っていない。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/dum-di-ka-dum-dum/playlist.m3u8",
    },
    {
      id: "pado-pado-parade",
      title: "ぱどぱどパレード",
      artist: "yuruimukun",
      genre: "vocaloid",
      description: "「ぱどぱど、ぱっぱらぱど」。口唱歌が弾ける、初音ミク歌唱のハロウィンのボカロ曲です。ベルが鳴るたびに色も景色も増えていく、にぎやかなパレードの歌。意味のない言葉の響きそのものが主役の一曲です。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/pado-pado-parade/playlist.m3u8",
    },
    {
      id: "out-of-world",
      title: "アウトオブワールド",
      artist: "yuruimukun",
      genre: "vocaloid",
      description: "境界線を越えた先の、まだ触れない場所へ。初音ミクの歌声が重なるロックナンバーです。",
      src: "https://pub-d7bcb1d667eb4d02a8c23a3291df3129.r2.dev/tracks/out-of-world/playlist.m3u8",
    },];

  // Single track mode for individual track pages
  if (window.SINGLE_TRACK) {
    PLAYLIST.length = 0;
    PLAYLIST.push(window.SINGLE_TRACK);
  }

  // メインプレイリスト定義（ランキング順）
  const MAIN_LISTS = {
    lofi: ["picnic","ie-cafe","neko-cafe","umi-cafe","oyasumi","tomoshibi","kitsuneko-zoku"],
    normal: ["akan","nekosanka","oumagadoki","chirizakura","awafuki","komebattle","neko car","reverth going back","band CatsF","sakana","atawo","SUNMA","acid","kitsune-punk","oumagadoki-piano","furikaeru","namaenomama","minatomati","mizutabi","dancing-nekos","amazon","dum-di-ka-dum-dum","pado-pado-parade","out-of-world"],
    timeline: [
      "mujun-sanka","awafuki","battle","oumagadoki","wasure-oto","band CatsF","SUNMA","chirizakura",
      "furikaeru","reverth going back","komebattle","odoro-","yabimi","atawo","antinomy day","nekokan",
      "meitantei","acid","BINGO","kokokokomebattle","yoku","ie-cafe","neko-cafe","umi-cafe",
      "atsu","picnic","sakana","forest session","runing culture","revolutionary event","second of the world","kelt",
      "sekaizora","neko car","Danmaku","Marron battle","oyasumi","ninja","tomoshibi","halloween-manul neko",
      "MIKAN NEKOSAN","halloween-okataduke","owatte-hajimatte","onnrei","yugudorasiru-1","yugudorasiru-2","yugudorasiru-3","yuruimukun-beat1",
      "yuruimukun-beat2","travel-manul-nekosan","negai","meow","jibungajibunzyanainonara","manji","nekosan wa sugoi-uta","nekosanka",
      "hai","oumagadoki-piano","sun-cafe","kitsune-punk","kitsuneko-zoku","breakbeats","run","wakeup-nekosan",
      "marina","namaenomama","minatomati","mizutabi","dancing-nekos","amazon","dum-di-ka-dum-dum","pado-pado-parade",
      "out-of-world"
    ],
    // 歌もの。ジャンル uta と vocaloid（ジャンル絞り込みUIが「歌もの」として束ねている2つ）の全曲。
    // 前半がゆるいむくん本人の歌、後半が初音ミク。歌い手が途中で行き来しないようまとめてある。
    // 最後は逢魔時のピアノ版を余韻として置く。
    uta: [
      "nekosanka","nekosan wa sugoi-uta","run","breakbeats","manji","dum-di-ka-dum-dum",
      "jibungajibunzyanainonara","oumagadoki","wasure-oto","mujun-sanka","yoku","owatte-hajimatte",
      "namaenomama","onnrei","hai","pado-pado-parade","out-of-world","oumagadoki-piano"
    ],
    all: null  // nullの場合は全曲を名前順で表示
  };

  // リストの表示名。プレイリストの見出しと、聴き終わりの案内で使う
  const LIST_LABELS = {
    lofi: 'ゆったり',
    normal: '通常',
    timeline: '時系列',
    uta: '歌もの',
    all: '全曲'
  };

  // ジャンルの表示名。歌ものは誰が歌っているかで分かれているのに、
  // ボタンが uta / vocaloid のままだと分かれていることが伝わらないので日本語にする。
  // インスト側は lofi や kelt のようにジャンル名として通じるのでそのまま。
  const GENRE_LABELS = {
    uta: '本人の歌',
    vocaloid: '初音ミク'
  };

  function genreLabel(genre) {
    return GENRE_LABELS[genre] || genre;
  }

  const state = {
    currentIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: 0,
    volume: 1,
    isMuted: false,
    shuffleOrder: [],
    hls: null,
    currentMainList: 'lofi',
    currentGenre: 'all',
    filteredPlaylist: [],
    isGenreExpanded: false,
    hasCountedPlay: false
  };

  const elements = {
    audio: document.getElementById('audioPlayer'),
    albumArt: document.getElementById('albumArt'),
    trackTitle: document.getElementById('trackTitle'),
    trackArtist: document.getElementById('trackArtist'),
    trackDescription: document.getElementById('trackDescription'),
    timeCurrent: document.getElementById('timeCurrent'),
    timeTotal: document.getElementById('timeTotal'),
    progressBar: document.getElementById('progressBar'),
    progressFill: document.getElementById('progressFill'),
    progressHandle: document.getElementById('progressHandle'),
    playBtn: document.getElementById('playBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    volumeBtn: document.getElementById('volumeBtn'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeFill: document.getElementById('volumeFill'),
    volumeHandle: document.getElementById('volumeHandle'),
    playlist: document.getElementById('playlist'),
    genreFilter: document.getElementById('genreFilter'),
    mainListFilter: document.getElementById('mainListFilter'),
    playShuffleBtn: document.getElementById('playShuffleBtn'),
    playOrderBtn: document.getElementById('playOrderBtn'),
    playlistEndModal: document.getElementById('playlistEndModal'),
    playlistEndTitle: document.getElementById('playlistEndTitle'),
    playlistEndText: document.getElementById('playlistEndText'),
    playlistEndConfirmBtn: document.getElementById('playlistEndConfirmBtn'),
    playlistEndDismissBtn: document.getElementById('playlistEndDismissBtn')
  };

  function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
    var mins = Math.floor(seconds / 60);
    var secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function shuffleArray(array) {
    var shuffled = array.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = temp;
    }
    return shuffled;
  }

  function getGenres() {
    var genres = [];
    getAvailablePlaylist().forEach(function (track) {
      if (track.genre && genres.indexOf(track.genre) === -1) {
        genres.push(track.genre);
      }
    });
    genres.sort();
    return ['all'].concat(genres);
  }

  function getAvailablePlaylist() {
    var now = Date.now();
    return PLAYLIST.filter(function (track) {
      return !track.expiresAt || new Date(track.expiresAt).getTime() > now;
    });
  }

  function scheduleExpiryRefresh() {
    var nextExpiry = PLAYLIST.reduce(function (earliest, track) {
      if (!track.expiresAt) return earliest;
      var expiry = new Date(track.expiresAt).getTime();
      return expiry > Date.now() && (!earliest || expiry < earliest) ? expiry : earliest;
    }, 0);
    if (nextExpiry) {
      window.setTimeout(function () { window.location.reload(); }, nextExpiry - Date.now() + 250);
    }
  }

  function filterPlaylist(genre) {
    // まずメインリストでフィルタリング
    var mainListIds = MAIN_LISTS[state.currentMainList];
    var availablePlaylist = getAvailablePlaylist();
    var baseList = [];

    if (mainListIds === null) {
      // ALLの場合は全曲を名前順でソート
      baseList = availablePlaylist.slice().sort(function (a, b) {
        return a.id.toLowerCase().localeCompare(b.id.toLowerCase());
      });
    } else {
      // メインリストの順番を維持してフィルタリング
      mainListIds.forEach(function (id) {
        var track = availablePlaylist.find(function (t) { return t.id === id; });
        if (track) baseList.push(track);
      });
    }

    // ジャンルでさらにフィルタリング
    if (genre === 'all') {
      state.filteredPlaylist = baseList;
    } else {
      state.filteredPlaylist = baseList.filter(function (track) {
        return track.genre === genre;
      });
    }
  }

  function setMainList(listType) {
    state.currentMainList = listType;
    state.currentGenre = 'all';
    filterPlaylist('all');
    updateMainListFilter();
    updateGenreFilter();
    updatePlaylistUI();
    if (state.filteredPlaylist.length > 0) {
      var firstOriginalIndex = getOriginalIndex(0);
      if (firstOriginalIndex >= 0) loadTrack(firstOriginalIndex, false);
    }
  }

  function updateMainListFilter() {
    if (!elements.mainListFilter) return;
    var buttons = elements.mainListFilter.querySelectorAll('.main-list-btn');
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.list === state.currentMainList);
    });
  }

  function getOriginalIndex(filteredIndex) {
    if (filteredIndex < 0 || filteredIndex >= state.filteredPlaylist.length) return -1;
    var track = state.filteredPlaylist[filteredIndex];
    for (var i = 0; i < PLAYLIST.length; i++) {
      if (PLAYLIST[i].id === track.id) return i;
    }
    return -1;
  }

  function getFilteredIndex(originalIndex) {
    if (originalIndex < 0 || originalIndex >= PLAYLIST.length) return -1;
    var track = PLAYLIST[originalIndex];
    for (var i = 0; i < state.filteredPlaylist.length; i++) {
      if (state.filteredPlaylist[i].id === track.id) return i;
    }
    return -1;
  }

  // 折りたたんでいる時も、今どのジャンルで絞り込んでいるか分かるようにする
  function genreToggleLabel() {
    if (state.isGenreExpanded) {
      return '<span class="toggle-arrow">▼</span> 閉じる';
    }
    if (state.currentGenre && state.currentGenre !== 'all') {
      return '<span class="toggle-arrow">▼</span> ジャンル: ' + genreLabel(state.currentGenre);
    }
    return '<span class="toggle-arrow">▼</span> ジャンル選択';
  }

  function updateGenreFilter() {
    if (!elements.genreFilter) return;
    elements.genreFilter.innerHTML = '';
    var genres = getGenres();

    // Header with All button and toggle button
    var header = document.createElement('div');
    header.className = 'genre-filter-header';

    // All button
    var allBtn = document.createElement('button');
    allBtn.className = 'genre-btn';
    allBtn.textContent = 'All';
    allBtn.dataset.genre = 'all';
    if (state.currentGenre === 'all') allBtn.classList.add('active');
    allBtn.addEventListener('click', function () { setGenre('all'); });
    header.appendChild(allBtn);

    // Toggle button (only if there are other genres)
    if (genres.length > 1) {
      var toggleBtn = document.createElement('button');
      toggleBtn.className = 'genre-toggle-btn';
      if (state.isGenreExpanded) toggleBtn.classList.add('expanded');
      if (state.currentGenre !== 'all') toggleBtn.classList.add('has-selection');
      toggleBtn.innerHTML = genreToggleLabel();
      toggleBtn.addEventListener('click', toggleGenreList);
      header.appendChild(toggleBtn);
    }

    elements.genreFilter.appendChild(header);

    // Genre list (collapsible)
    if (genres.length > 1) {
      var genreList = document.createElement('div');
      genreList.className = 'genre-list';
      genreList.id = 'genreList';
      if (state.isGenreExpanded) genreList.classList.add('expanded');

      // Vocal genres (hardcoded)
      var vocalGenres = ['uta', 'vocaloid'];

      // Separate instrument and vocal genres
      var instGenres = [];
      var vocalList = [];
      genres.forEach(function (genre) {
        if (genre === 'all') return;
        if (vocalGenres.indexOf(genre) >= 0) {
          vocalList.push(genre);
        } else {
          instGenres.push(genre);
        }
      });

      // Instrument section
      if (instGenres.length > 0) {
        var instSection = document.createElement('div');
        instSection.className = 'genre-section';

        var instHeader = document.createElement('div');
        instHeader.className = 'genre-section-header';
        instHeader.textContent = 'インスト';
        instSection.appendChild(instHeader);

        var instButtons = document.createElement('div');
        instButtons.className = 'genre-section-buttons';
        instGenres.forEach(function (genre) {
          var btn = document.createElement('button');
          btn.className = 'genre-btn';
          btn.textContent = genre;
          btn.dataset.genre = genre;
          if (genre === state.currentGenre) btn.classList.add('active');
          btn.addEventListener('click', function () { setGenre(genre); });
          instButtons.appendChild(btn);
        });
        instSection.appendChild(instButtons);
        genreList.appendChild(instSection);
      }

      // Vocal section
      if (vocalList.length > 0) {
        var vocalSection = document.createElement('div');
        vocalSection.className = 'genre-section genre-section-vocal';

        var vocalHeader = document.createElement('div');
        vocalHeader.className = 'genre-section-header';
        vocalHeader.textContent = '歌もの';
        vocalSection.appendChild(vocalHeader);

        var vocalButtons = document.createElement('div');
        vocalButtons.className = 'genre-section-buttons';
        vocalList.forEach(function (genre) {
          var btn = document.createElement('button');
          btn.className = 'genre-btn genre-btn-vocal';
          btn.textContent = genreLabel(genre);
          btn.dataset.genre = genre;
          if (genre === state.currentGenre) btn.classList.add('active');
          btn.addEventListener('click', function () { setGenre(genre); });
          vocalButtons.appendChild(btn);
        });
        vocalSection.appendChild(vocalButtons);
        genreList.appendChild(vocalSection);
      }

      elements.genreFilter.appendChild(genreList);
    }
  }

  function toggleGenreList() {
    state.isGenreExpanded = !state.isGenreExpanded;
    var genreList = document.getElementById('genreList');
    var toggleBtn = elements.genreFilter.querySelector('.genre-toggle-btn');

    if (genreList) {
      genreList.classList.toggle('expanded', state.isGenreExpanded);
    }
    if (toggleBtn) {
      toggleBtn.classList.toggle('expanded', state.isGenreExpanded);
      toggleBtn.classList.toggle('has-selection', state.currentGenre !== 'all');
      toggleBtn.innerHTML = genreToggleLabel();
    }
  }

  function setGenre(genre) {
    state.currentGenre = genre;
    filterPlaylist(genre);
    updateGenreFilter();
    updatePlaylistUI();
  }

  function generateShuffleOrder() {
    var indices = [];
    for (var i = 0; i < state.filteredPlaylist.length; i++) indices.push(i);
    state.shuffleOrder = shuffleArray(indices);
    var currentFilteredIndex = getFilteredIndex(state.currentIndex);
    if (currentFilteredIndex >= 0) {
      var pos = state.shuffleOrder.indexOf(currentFilteredIndex);
      if (pos > 0) {
        state.shuffleOrder.splice(pos, 1);
        state.shuffleOrder.unshift(currentFilteredIndex);
      }
    }
  }

  function sendPlayCount(trackId) {
    if (!trackId) return;
    // Firebase経由で再生カウントを送信
    if (typeof window.firebasePlayCount === 'function') {
      window.firebasePlayCount(trackId);
    }
    // 流入元の有無に関わらず再生開始を記録する（直接来た人の再生も見たいため）
    if (typeof window.firebaseTrafficPlay === 'function') {
      window.firebaseTrafficPlay({ trackId: trackId });
    }
  }

  function initHLS(src) {
    if (state.hls) {
      state.hls.destroy();
      state.hls = null;
    }
    if (Hls.isSupported()) {
      state.hls = new Hls({
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        maxBufferSize: 60 * 1000 * 1000,
        maxBufferHole: 0.5
      });
      state.hls.loadSource(src);
      state.hls.attachMedia(elements.audio);
      state.hls.on(Hls.Events.MANIFEST_PARSED, function () {
        if (state.isPlaying) elements.audio.play();
      });
      state.hls.on(Hls.Events.ERROR, function (event, data) {
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) state.hls.startLoad();
          else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) state.hls.recoverMediaError();
          else state.hls.destroy();
        }
      });
    } else if (elements.audio.canPlayType('application/vnd.apple.mpegurl')) {
      elements.audio.src = src;
    }
  }

  function loadTrack(index, autoPlay) {
    if (index < 0 || index >= PLAYLIST.length || getAvailablePlaylist().indexOf(PLAYLIST[index]) === -1) return;
    state.currentIndex = index;
    state.hasCountedPlay = false;
    var track = PLAYLIST[index];
    elements.trackTitle.textContent = track.title;
    elements.trackArtist.textContent = track.artist;
    elements.trackDescription.textContent = track.description || '';
    if (track.artwork) {
      var artwork = document.createElement('img');
      artwork.src = track.artwork;
      artwork.alt = track.title + ' のサムネイル';
      elements.albumArt.replaceChildren(artwork);
    } else {
      elements.albumArt.innerHTML = '<span class="album-art-placeholder">🎵</span>';
    }
    elements.timeCurrent.textContent = '0:00';
    elements.timeTotal.textContent = formatTime(track.duration);
    elements.progressFill.style.width = '0%';
    elements.progressHandle.style.left = '0%';
    updatePlaylistUI();
    initHLS(track.src);
    if (autoPlay) play();
  }

  function play() {
    if (PLAYLIST.length === 0) return;
    document.dispatchEvent(new CustomEvent('yuruimukun:main-player-play'));
    elements.audio.play().then(function () {
      state.isPlaying = true;
      updatePlayButton();
      updatePlaylistUI();
      // Send play count (only once per track)
      if (!state.hasCountedPlay) {
        state.hasCountedPlay = true;
        var track = PLAYLIST[state.currentIndex];
        if (track) sendPlayCount(track.id);
      }
    }).catch(function () {
      state.isPlaying = false;
      updatePlayButton();
    });
  }

  function pause() {
    elements.audio.pause();
    state.isPlaying = false;
    updatePlayButton();
    updatePlaylistUI();
  }

  function togglePlay() {
    if (state.isPlaying) pause();
    else play();
  }

  function playNext() {
    if (state.repeatMode === 2) {
      elements.audio.currentTime = 0;
      play();
      return;
    }
    var currentFilteredIndex = getFilteredIndex(state.currentIndex);
    var nextFilteredIndex;
    if (state.isShuffle) {
      var pos = state.shuffleOrder.indexOf(currentFilteredIndex);
      if (pos < state.shuffleOrder.length - 1) {
        nextFilteredIndex = state.shuffleOrder[pos + 1];
      } else if (state.repeatMode === 1) {
        generateShuffleOrder();
        nextFilteredIndex = state.shuffleOrder[0];
      } else {
        pause();
        showPlaylistEndModal();
        return;
      }
    } else {
      if (currentFilteredIndex < state.filteredPlaylist.length - 1) {
        nextFilteredIndex = currentFilteredIndex + 1;
      } else if (state.repeatMode === 1) {
        nextFilteredIndex = 0;
      } else {
        pause();
        showPlaylistEndModal();
        return;
      }
    }
    var nextOriginalIndex = getOriginalIndex(nextFilteredIndex);
    if (nextOriginalIndex >= 0) loadTrack(nextOriginalIndex, true);
  }

  function playPrev() {
    if (elements.audio.currentTime > 3) {
      elements.audio.currentTime = 0;
      return;
    }
    var currentFilteredIndex = getFilteredIndex(state.currentIndex);
    var prevFilteredIndex;
    if (state.isShuffle) {
      var pos = state.shuffleOrder.indexOf(currentFilteredIndex);
      prevFilteredIndex = pos > 0 ? state.shuffleOrder[pos - 1] : currentFilteredIndex;
    } else {
      prevFilteredIndex = currentFilteredIndex > 0 ? currentFilteredIndex - 1 : 0;
    }
    var prevOriginalIndex = getOriginalIndex(prevFilteredIndex);
    if (prevOriginalIndex >= 0) loadTrack(prevOriginalIndex, true);
  }

  function toggleShuffle() {
    state.isShuffle = !state.isShuffle;
    elements.shuffleBtn.classList.toggle('active', state.isShuffle);
    if (state.isShuffle) generateShuffleOrder();
  }

  function toggleRepeat() {
    state.repeatMode = (state.repeatMode + 1) % 3;
    elements.repeatBtn.classList.remove('active', 'repeat-one');
    if (state.repeatMode === 1) elements.repeatBtn.classList.add('active');
    else if (state.repeatMode === 2) elements.repeatBtn.classList.add('active', 'repeat-one');
  }

  function setVolume(value) {
    state.volume = Math.max(0, Math.min(1, value));
    elements.audio.volume = state.isMuted ? 0 : state.volume;
    var percent = state.volume * 100;
    elements.volumeFill.style.width = percent + '%';
    elements.volumeHandle.style.left = percent + '%';
    if (state.volume > 0 && state.isMuted) {
      state.isMuted = false;
      updateVolumeIcon();
    }
  }

  function toggleMute() {
    state.isMuted = !state.isMuted;
    elements.audio.volume = state.isMuted ? 0 : state.volume;
    updateVolumeIcon();
  }

  function seek(percent) {
    var duration = elements.audio.duration;
    if (!isNaN(duration) && isFinite(duration)) {
      elements.audio.currentTime = duration * percent;
    }
  }

  function playShuffled() {
    if (state.filteredPlaylist.length === 0) return;
    state.isShuffle = true;
    elements.shuffleBtn.classList.add('active');
    var indices = [];
    for (var i = 0; i < state.filteredPlaylist.length; i++) indices.push(i);
    state.shuffleOrder = shuffleArray(indices);
    var firstOriginalIndex = getOriginalIndex(state.shuffleOrder[0]);
    if (firstOriginalIndex >= 0) loadTrack(firstOriginalIndex, true);
  }

  function playInOrder() {
    if (state.filteredPlaylist.length === 0) return;
    state.isShuffle = false;
    elements.shuffleBtn.classList.remove('active');
    var firstOriginalIndex = getOriginalIndex(0);
    if (firstOriginalIndex >= 0) loadTrack(firstOriginalIndex, true);
  }

  function showPlaylistEndModal() {
    if (!elements.playlistEndModal) return;
    var isAllShuffle = state.currentMainList === 'all' && state.isShuffle;
    // 何を聴き終えたのかを先に出す。区切りが分からないまま次を勧められると唐突になるため。
    // ジャンルで絞って聴いていたなら、リスト名よりそのジャンル名のほうが実感に近い
    var endedLabel = state.currentGenre && state.currentGenre !== 'all' ?
      genreLabel(state.currentGenre) :
      (LIST_LABELS[state.currentMainList] || '');

    if (elements.playlistEndTitle) {
      elements.playlistEndTitle.textContent = isAllShuffle ?
        '全曲を聴き終わりました' :
        (endedLabel ? endedLabel + 'を最後まで聴きました' : 'リストを最後まで再生しました');
    }
    if (elements.playlistEndText) {
      elements.playlistEndText.textContent = isAllShuffle ?
        'もう一度シャッフルで聴きますか？' :
        'ここで一区切りです。このまま全曲をシャッフルで聴きますか？';
    }
    if (elements.playlistEndConfirmBtn) {
      elements.playlistEndConfirmBtn.textContent = isAllShuffle ?
        '🔀 もう一度シャッフル再生' : '🔀 全曲をシャッフル再生';
    }
    elements.playlistEndModal.hidden = false;
  }

  function hidePlaylistEndModal() {
    if (!elements.playlistEndModal) return;
    elements.playlistEndModal.hidden = true;
  }

  function confirmPlaylistEndSuggestion() {
    hidePlaylistEndModal();
    if (state.currentMainList !== 'all') {
      state.currentMainList = 'all';
      state.currentGenre = 'all';
      filterPlaylist('all');
      updateMainListFilter();
      updateGenreFilter();
      updatePlaylistUI();
    }
    playShuffled();
  }

  function updatePlayButton() {
    var iconPlay = elements.playBtn.querySelector('.icon-play');
    var iconPause = elements.playBtn.querySelector('.icon-pause');
    if (state.isPlaying) {
      iconPlay.style.display = 'none';
      iconPause.style.display = 'block';
    } else {
      iconPlay.style.display = 'block';
      iconPause.style.display = 'none';
    }
  }

  function updateVolumeIcon() {
    var iconVolume = elements.volumeBtn.querySelector('.icon-volume');
    var iconMute = elements.volumeBtn.querySelector('.icon-mute');
    if (state.isMuted || state.volume === 0) {
      iconVolume.style.display = 'none';
      iconMute.style.display = 'block';
    } else {
      iconVolume.style.display = 'block';
      iconMute.style.display = 'none';
    }
  }

  function updateProgress() {
    var current = elements.audio.currentTime;
    var duration = elements.audio.duration;
    if (isNaN(duration) || !isFinite(duration)) return;
    var percent = (current / duration) * 100;
    elements.progressFill.style.width = percent + '%';
    elements.progressHandle.style.left = percent + '%';
    elements.timeCurrent.textContent = formatTime(current);
    elements.timeTotal.textContent = formatTime(duration);
  }

  function updatePlaylistUI() {
    elements.playlist.innerHTML = '';
    state.filteredPlaylist.forEach(function (track, filteredIndex) {
      var originalIndex = getOriginalIndex(filteredIndex);
      var li = document.createElement('li');
      li.className = 'playlist-item';
      li.tabIndex = 0;
      li.setAttribute('role', 'button');
      li.setAttribute('aria-label', track.title + 'を再生');
      if (originalIndex === state.currentIndex) {
        li.classList.add('active');
        if (state.isPlaying) li.classList.add('playing');
      }
      var icon = document.createElement('div');
      icon.className = 'playlist-item-icon';
      if (originalIndex === state.currentIndex && state.isPlaying) {
        var indicator = document.createElement('div');
        indicator.className = 'playing-indicator';
        indicator.innerHTML = '<span></span><span></span><span></span>';
        icon.appendChild(indicator);
      } else {
        icon.textContent = filteredIndex + 1;
      }
      var info = document.createElement('div');
      info.className = 'playlist-item-info';
      var title = document.createElement('div');
      title.className = 'playlist-item-title';
      title.textContent = track.title;
      info.appendChild(title);
      var duration = document.createElement('span');
      duration.className = 'playlist-item-duration';
      duration.textContent = track.duration ? formatTime(track.duration) : '';
      li.appendChild(icon);
      li.appendChild(info);
      li.appendChild(duration);
      li.addEventListener('click', function () {
        if (originalIndex === state.currentIndex) togglePlay();
        else loadTrack(originalIndex, true);
      });
      li.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        li.click();
      });
      elements.playlist.appendChild(li);
    });
  }

  function setupEventListeners() {
    elements.playBtn.addEventListener('click', togglePlay);
    elements.prevBtn.addEventListener('click', playPrev);
    elements.nextBtn.addEventListener('click', playNext);
    elements.shuffleBtn.addEventListener('click', toggleShuffle);
    elements.repeatBtn.addEventListener('click', toggleRepeat);
    elements.volumeBtn.addEventListener('click', toggleMute);
    if (elements.playShuffleBtn) elements.playShuffleBtn.addEventListener('click', playShuffled);
    if (elements.playOrderBtn) elements.playOrderBtn.addEventListener('click', playInOrder);
    if (elements.playlistEndConfirmBtn) elements.playlistEndConfirmBtn.addEventListener('click', confirmPlaylistEndSuggestion);
    if (elements.playlistEndDismissBtn) elements.playlistEndDismissBtn.addEventListener('click', hidePlaylistEndModal);
    if (elements.playlistEndModal) {
      elements.playlistEndModal.addEventListener('click', function (e) {
        if (e.target === elements.playlistEndModal) hidePlaylistEndModal();
      });
    }

    var isDraggingProgress = false;
    function handleProgressDrag(e) {
      var rect = elements.progressBar.getBoundingClientRect();
      seek(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    }
    elements.progressBar.addEventListener('mousedown', function (e) {
      isDraggingProgress = true;
      handleProgressDrag(e);
    });
    document.addEventListener('mousemove', function (e) {
      if (isDraggingProgress) handleProgressDrag(e);
    });
    document.addEventListener('mouseup', function () {
      isDraggingProgress = false;
    });
    elements.progressBar.addEventListener('touchstart', function (e) {
      var touch = e.touches[0];
      var rect = elements.progressBar.getBoundingClientRect();
      seek(Math.max(0, Math.min(1, (touch.clientX - rect.left) / rect.width)));
    });

    var isDraggingVolume = false;
    function handleVolumeDrag(e) {
      var rect = elements.volumeSlider.getBoundingClientRect();
      setVolume(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    }
    elements.volumeSlider.addEventListener('mousedown', function (e) {
      isDraggingVolume = true;
      handleVolumeDrag(e);
    });
    document.addEventListener('mousemove', function (e) {
      if (isDraggingVolume) handleVolumeDrag(e);
    });
    document.addEventListener('mouseup', function () {
      isDraggingVolume = false;
    });

    elements.audio.addEventListener('timeupdate', updateProgress);
    elements.audio.addEventListener('ended', playNext);
    elements.audio.addEventListener('loadedmetadata', function () {
      elements.timeTotal.textContent = formatTime(elements.audio.duration);
      if (PLAYLIST[state.currentIndex]) {
        PLAYLIST[state.currentIndex].duration = elements.audio.duration;
        updatePlaylistUI();
      }
    });

    document.addEventListener('yuruimukun:top-arrival-bgm-play', function () {
      if (state.isPlaying) pause();
    });

    document.addEventListener('yuruimukun:play-all-shuffled', function () {
      setMainList('all');
      playShuffled();
    });

    document.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON' || e.target.tagName === 'SELECT') return;
      switch (e.code) {
        case 'Space': e.preventDefault(); togglePlay(); break;
        case 'ArrowLeft': e.preventDefault(); if (e.shiftKey) playPrev(); else seek((elements.audio.currentTime - 5) / elements.audio.duration); break;
        case 'ArrowRight': e.preventDefault(); if (e.shiftKey) playNext(); else seek((elements.audio.currentTime + 5) / elements.audio.duration); break;
        case 'ArrowUp': e.preventDefault(); setVolume(state.volume + 0.1); break;
        case 'ArrowDown': e.preventDefault(); setVolume(state.volume - 0.1); break;
        case 'KeyM': e.preventDefault(); toggleMute(); break;
      }
    });

    if ('mediaSession' in navigator) {
      navigator.mediaSession.setActionHandler('play', play);
      navigator.mediaSession.setActionHandler('pause', pause);
      navigator.mediaSession.setActionHandler('previoustrack', playPrev);
      navigator.mediaSession.setActionHandler('nexttrack', playNext);
    }
  }

  function init() {
    if (PLAYLIST.length === 0) {
      elements.trackTitle.textContent = 'No tracks';
      return;
    }

    // URLパラメータで曲指定があるかチェック
    var urlParams = new URLSearchParams(window.location.search);
    var trackParam = urlParams.get('track');
    var initialTrackIndex = -1;

    // トップの入口から「その気分のリストごと」渡されることがある。
    // 例: /?list=uta なら歌ものが最後まで続けて鳴り、終わったら聴き終わりの案内が出る。
    var listParam = urlParams.get('list');
    var initialList = (listParam && Object.prototype.hasOwnProperty.call(MAIN_LISTS, listParam)) ? listParam : null;

    if (trackParam) {
      // 指定された曲を全PLAYLISTから検索
      for (var i = 0; i < PLAYLIST.length; i++) {
        if (PLAYLIST[i].id === trackParam && getAvailablePlaylist().indexOf(PLAYLIST[i]) !== -1) {
          initialTrackIndex = i;
          break;
        }
      }
    }

    // メインリストフィルターのイベント設定
    if (elements.mainListFilter) {
      var buttons = elements.mainListFilter.querySelectorAll('.main-list-btn');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          setMainList(btn.dataset.list);
        });
      });
    }

    // 指定が無ければデフォルトのlofi
    state.currentMainList = initialList || 'lofi';
    filterPlaylist('all');
    updateMainListFilter();
    updateGenreFilter();
    setVolume(1);
    updateVolumeIcon();
    updatePlaylistUI();
    setupEventListeners();
    scheduleExpiryRefresh();

    // URLパラメータで曲が指定されていれば、その曲を自動再生
    if (initialTrackIndex >= 0) {
      loadTrack(initialTrackIndex, true);
    } else if (initialList && state.filteredPlaylist.length > 0) {
      // リスト指定で来た時は、そのリストの1曲目から続けて鳴らす
      var listFirstIndex = getOriginalIndex(0);
      if (listFirstIndex >= 0) loadTrack(listFirstIndex, true);
    } else if (state.filteredPlaylist.length > 0) {
      // filteredPlaylistの最初の曲を読み込む
      var firstOriginalIndex = getOriginalIndex(0);
      if (firstOriginalIndex >= 0) loadTrack(firstOriginalIndex, false);
    }
  }

  // トップページの導線ボタンから操作するための公開API
  window.yuruimukunPlayer = {
    // 指定IDの曲を再生する。表示中のリストに無ければ全曲リストへ切り替えてから鳴らす
    playTrackById: function (trackId) {
      if (!trackId) return false;
      for (var i = 0; i < PLAYLIST.length; i++) {
        if (PLAYLIST[i].id !== trackId) continue;
        if (getAvailablePlaylist().indexOf(PLAYLIST[i]) === -1) return false;
        if (getFilteredIndex(i) < 0) {
          state.currentMainList = 'all';
          state.currentGenre = 'all';
          filterPlaylist('all');
          updateMainListFilter();
          updateGenreFilter();
        }
        loadTrack(i, true);
        return true;
      }
      return false;
    },

    // リストとジャンルを切り替えるだけ（再生はしない）
    selectList: function (listType, genre) {
      if (listType) {
        state.currentMainList = listType;
      }
      state.currentGenre = genre || 'all';
      filterPlaylist(state.currentGenre);
      updateMainListFilter();
      updateGenreFilter();
      updatePlaylistUI();
      if (state.filteredPlaylist.length > 0) {
        var firstOriginalIndex = getOriginalIndex(0);
        if (firstOriginalIndex >= 0) loadTrack(firstOriginalIndex, false);
      }
      return state.filteredPlaylist.length;
    },

    // 表示中のリストが何曲あるか
    getVisibleCount: function () {
      return state.filteredPlaylist.length;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
