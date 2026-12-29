/* Disney Together - Ver.11: trip-day operating schedule and expanded food catalog. Existing v4 Supabase schema; no migration required. */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const norm = s => String(s??"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s・･。、，！!？?「」『』（）()：:＆&®™\-‐–—]/g,"");
const TDR="https://www.tokyodisneyresort.jp/";
const base=p=>p==="ランド"?"tdl":"tds";
const official=(p,t)=>TDR+base(p)+"/"+(t==="アトラクション"?"attraction/":t==="ショップ"?"shop/":t==="フード"?"restaurant/":"map.html");
const areaDefs={
 "ランド":[
  ["クリッターカントリー","🦫",0,0],["ファンタジーランド","🏰",1,0],["トゥーンタウン","🎈",2,0],
  ["ウエスタンランド","🌵",0,1],["アドベンチャーランド","🌴",0,2],["トゥモローランド","🚀",2,1],["ワールドバザール","🏘️",1,3]],
 "シー":[
  ["ファンタジースプリングス","🌸",0,0],["ロストリバーデルタ","🌿",1,0],["アラビアンコースト","🕌",2,0],
  ["ポートディスカバリー","⚙️",0,1],["ミステリアスアイランド","🌋",1,1],["マーメイドラグーン","🐚",2,1],
  ["アメリカンウォーターフロント","⚓",0,2],["メディテレーニアンハーバー","⛵",1,3]]
};
const facilities=[];
function addFacilities(p,area,type,rows){
 for(const row of rows){
  const [name,...aliases]=typeof row==="string"?[row]:row;
  facilities.push({name,aliases,park:p,area,type,url:official(p,type)});
 }
}
const L="ランド",S="シー",R="アトラクション",H="スポット",B="ショップ",F="フード";
addFacilities(L,"ワールドバザール",R,["オムニバス","ペニーアーケード"]);
addFacilities(L,"アドベンチャーランド",R,[["カリブの海賊","カリブ"],["ジャングルクルーズ：ワイルドライフ・エクスペディション","ジャングルクルーズ"],"ウエスタンリバー鉄道","魅惑のチキルーム","スイスファミリー・ツリーハウス"]);
addFacilities(L,"ウエスタンランド",R,[["ビッグサンダー・マウンテン","ビッグサンダー","ビッグサンダーマウンテン"],"蒸気船マークトウェイン号","トムソーヤ島いかだ","ウエスタンランド・シューティングギャラリー","カントリーベア・シアター"]);
addFacilities(L,"クリッターカントリー",R,[["スプラッシュ・マウンテン","スプラッシュ","スプラッシュマウンテン"],"ビーバーブラザーズのカヌー探険"]);
addFacilities(L,"ファンタジーランド",R,[["美女と野獣『魔法のものがたり』","美女と野獣","美女野獣"],["プーさんのハニーハント","プーさん","ハニーハント"],["イッツ・ア・スモールワールド","スモールワールド"],["ホーンテッドマンション","ホーンテッド"],"ピーターパン空の旅","白雪姫と七人のこびと","ピノキオの冒険旅行","空飛ぶダンボ","アリスのティーパーティー","キャッスルカルーセル","ミッキーのフィルハーマジック","シンデレラのフェアリーテイル・ホール"]);
addFacilities(L,"トゥーンタウン",R,[["ミッキーの家とミート・ミッキー","ミートミッキー"],"ミニーの家","ドナルドのボート","チップとデールのツリーハウス",["ロジャーラビットのカートゥーンスピン","ロジャーラビット"],["ガジェットのゴーコースター","ガジェット"],"グーフィーのペイント＆プレイハウス"]);
addFacilities(L,"トゥモローランド",R,[["ベイマックスのハッピーライド","ベイマックス"],["モンスターズ・インク“ライド＆ゴーシーク！”","モンスターズインク","モンスターズ・インク"],["スター・ツアーズ：ザ・アドベンチャーズ・コンティニュー","スターツアーズ"],"スティッチ・エンカウンター"]);
addFacilities(S,"メディテレーニアンハーバー",R,[["ソアリン：ファンタスティック・フライト","ソアリン"],["ヴェネツィアン・ゴンドラ","ゴンドラ"],"フォートレス・エクスプロレーション","ディズニーシー・トランジットスチーマーライン（メディテレーニアンハーバー）"]);
addFacilities(S,"アメリカンウォーターフロント",R,[["タワー・オブ・テラー","タワテラ","タワーオブテラー"],["トイ・ストーリー・マニア！","トイストーリーマニア","トイマニ"],"タートル・トーク","ビッグシティ・ヴィークル","ディズニーシー・エレクトリックレールウェイ（アメリカンウォーターフロント）","ディズニーシー・トランジットスチーマーライン（アメリカンウォーターフロント）"]);
addFacilities(S,"ポートディスカバリー",R,[["ニモ＆フレンズ・シーライダー","ニモ","シーライダー"],"アクアトピア","ディズニーシー・エレクトリックレールウェイ（ポートディスカバリー）"]);
addFacilities(S,"ロストリバーデルタ",R,[["インディ・ジョーンズ・アドベンチャー：クリスタルスカルの魔宮","インディジョーンズ","インディ","インディージョーンズ","インディ・ジョーンズ"],["レイジングスピリッツ","レイジング"],"ディズニーシー・トランジットスチーマーライン（ロストリバーデルタ）"]);
facilities.find(x=>x.aliases.includes("インディジョーンズ")).url=TDR+"tds/attraction/detail/222";
addFacilities(S,"アラビアンコースト",R,[["シンドバッド・ストーリーブック・ヴォヤッジ","シンドバッド"],"キャラバンカルーセル",["ジャスミンのフライングカーペット","ジャスミン"],"マジックランプシアター"]);
addFacilities(S,"マーメイドラグーン",R,["フランダーのフライングフィッシュコースター","スカットルのスクーター","ジャンピン・ジェリーフィッシュ","ブローフィッシュ・バルーンレース","ワールプール","アリエルのプレイグラウンド"]);
addFacilities(S,"ミステリアスアイランド",R,[["センター・オブ・ジ・アース","センター","センターオブジアース"],["海底2万マイル","海底二万マイル"]]);
addFacilities(S,"ファンタジースプリングス",R,[["アナとエルサのフローズンジャーニー","アナ雪","フローズンジャーニー"],["ラプンツェルのランタンフェスティバル","ラプンツェル"],["ピーターパンのネバーランドアドベンチャー","ピーターパン","ネバーランドアドベンチャー"],["フェアリー・ティンカーベルのビジーバギー","ティンカーベル","ビジーバギー"]]);
addFacilities(L,"ファンタジーランド",H,[["シンデレラ城","お城"]]);
addFacilities(S,"メディテレーニアンハーバー",H,["ピアッツァ・トポリーノ"]);
addFacilities(S,"ミステリアスアイランド",H,["プロメテウス火山"]);
addFacilities(S,"アメリカンウォーターフロント",H,["S.S.コロンビア号"]);
addFacilities(S,"ファンタジースプリングス",H,["ファンタジースプリングス"]);
addFacilities(L,"ワールドバザール",B,["グランドエンポーリアム","ワールドバザール・コンフェクショナリー","ディズニー＆カンパニー"]);
addFacilities(S,"メディテレーニアンハーバー",B,["エンポーリオ","ヴァレンティーナズ・スウィート"]);
addFacilities(S,"アメリカンウォーターフロント",B,["マクダックス・デパートメントストア","アーント・ペグズ・ヴィレッジストア"]);
for(const [p,areas] of Object.entries(areaDefs)) for(const [name] of areas) if(!facilities.some(x=>x.park===p&&x.name===name))addFacilities(p,name,H,[name]);

addFacilities(L,"トゥーンタウン",R,["トゥーンパーク"]);
addFacilities(S,"メディテレーニアンハーバー",R,[["フォートレス・エクスプロレーション“ザ・レオナルドチャレンジ”","レオナルドチャレンジ"]]);
addFacilities(S,"マーメイドラグーン",R,[["マーメイドラグーンシアター","キング・トリトンのコンサート","マーメイドシアター"]]);
for(const f of facilities.filter(f=>f.name.includes("エレクトリックレールウェイ")))f.aliases.push("エレクトリックレールウェイ","ディズニーシー・エレクトリックレールウェイ","レールウェイ");
const foods=[];
function food(name,aliases,rows,url){foods.push({name,aliases,locations:rows.map(([park,area,store])=>({park,area,store,url:typeof url==="function"?url(park):url}))});}
const popcornURL=p=>TDR+base(p)+"/food/popcorn_taste/";
const wagon=s=>"ポップコーンワゴン（"+s+"）";
const popcorn=(flavor,aliases,rows)=>food("ポップコーン "+flavor+"味",[flavor,flavor+"ポップコーン",flavor+"味ポップコーン","ポップコーン"+flavor,...aliases,...aliases.map(a=>"ポップコーン"+a),...aliases.map(a=>a+"ポップコーン")],rows,popcornURL);
popcorn("キャラメル",["キャラメル味"],[
[L,"ワールドバザール",wagon("スウィートハート・カフェ前")],[L,"アドベンチャーランド",wagon("カフェ・オーリンズ前")],[L,"ウエスタンランド",wagon("カウボーイ・クックハウス前")],[L,"ファンタジーランド","ル・プティポッパー"],
[S,"アメリカンウォーターフロント",wagon("ドックサイドステージ前")],[S,"マーメイドラグーン",wagon("コーヴ・オブ・ワンダー横")]]);
popcorn("しょうゆバター",["醤油バター"],[[L,"ファンタジーランド",wagon("イッツ・ア・スモールワールド前")],[S,"マーメイドラグーン",wagon("スカットルのスクーター前")]]);
popcorn("ミルクチョコレート",["チョコポップコーン","チョコ味"],[[L,"トゥーンタウン","ポップ・ア・ロット・ポップコーン"],[S,"アメリカンウォーターフロント",wagon("ケープコッド・クックオフ前")]]);
popcorn("カレー",[],[[L,"ウエスタンランド",wagon("トレーディングポスト横")],[S,"アラビアンコースト",wagon("アラビアンコースト前")]]);
popcorn("ソルト",["塩ポップコーン"],[[L,"トゥモローランド",wagon("トレジャーコメット横")],[S,"ロストリバーデルタ",wagon("ハンガーステージ横")]]);
popcorn("ブラックペッパー",[],[[L,"アドベンチャーランド",wagon("ザ・ガゼーボ横")],[S,"メディテレーニアンハーバー",wagon("ソアリン：ファンタスティック・フライト前")]]);
popcorn("ハニー",["はちみつポップコーン"],[[L,"ファンタジーランド",wagon("プーさんのハニーハント前")]]);
popcorn("コーンポタージュ",[],[[L,"トゥーンタウン","トゥーンポップ"]]);
popcorn("ストロベリーミルフィーユ",[],[[L,"トゥモローランド","ビッグポップ"]]);
popcorn("ソルティキャラメル",[],[[L,"トゥモローランド","ビッグポップ"]]);
popcorn("チェダーチーズ",[],[[L,"トゥモローランド","ビッグポップ"]]);
popcorn("ガーリックシュリンプ",[],[[S,"アメリカンウォーターフロント",wagon("リドアイル前")],[S,"ファンタジースプリングス",wagon("フェアリー・ティンカーベルのビジーバギー前")]]);
popcorn("麻辣",["マーラー","マーラー味","麻辣味","マーラーポップコーン"],[[S,"アメリカンウォーターフロント",wagon("リバティ・ランディング・ダイナー前")]]);
popcorn("トリュフソルト",["トリュフ","トリュフ味"],[[S,"ポートディスカバリー",wagon("ホライズンベイ・レストラン横")]]);
food("ミッキーワッフル",["ワッフル"],[[L,"ワールドバザール","グレートアメリカン・ワッフルカンパニー"]],TDR+"tdl/restaurant/food/304/");
food("ギョウザドッグ",["餃子ドッグ","ぎょうざドッグ"],[[L,"アドベンチャーランド","ボイラールーム・バイツ"],[S,"ミステリアスアイランド","ノーチラスギャレー"]],TDR+"food/101/");
food("リトルグリーンまん",["リトルグリーンマン","グリーンまん"],[[L,"トゥモローランド","ソフトランディング"],[L,"トゥモローランド","パン・ギャラクティック・ピザ・ポート"],[L,"トゥモローランド","プラズマ・レイズ・ダイナー"],[S,"メディテレーニアンハーバー","ザンビーニ・ブラザーズ・リストランテ"],[S,"アメリカンウォーターフロント","ニューヨーク・デリ"],[S,"ロストリバーデルタ","ユカタン・ベースキャンプ・グリル"],[S,"ロストリバーデルタ","ユカタン・ベースキャンプ・グリル（テイクアウトカウンター）"]],TDR+"food/1779/");
food("ミッキーチュロス（シナモン）",["シナモンチュロス","ミッキーチュロスシナモン"],[[L,"クリッターカントリー","ラケッティのラクーンサルーン"],[L,"トゥモローランド","トゥモローランド・テラス"],[S,"アメリカンウォーターフロント","ハイタイド・トリート"],[S,"ロストリバーデルタ","ミゲルズ・エルドラド・キャンティーナ"]],TDR+"food/4644/");
food("ミッキーチュロス（クッキー＆クリーム）",["クッキークリームチュロス"],[[S,"メディテレーニアンハーバー","ザンビーニ・ブラザーズ・リストランテ"]],TDR+"food/4595/");
food("スモークターキーレッグ",["ターキーレッグ","ターキー"],[[L,"ウエスタンランド","カウボーイ・クックハウス"],[L,"ウエスタンランド","キャンプ・ウッドチャック・キッチン"],[S,"メディテレーニアンハーバー","リフレスコス"]],TDR+"food/128/");

food("チョコレートチュロス",["チョコチュロス","チョコレート味チュロス"],[[L,"アドベンチャーランド","パークサイドワゴン"],[L,"ウエスタンランド","ペコスビル・カフェ"],[S,"アラビアンコースト","オープンセサミ"],[S,"ファンタジースプリングス","ルックアウト・クックアウト"]],p=>TDR+base(p)+"/restaurant/");
food("クレームブリュレ風チュロス",["ブリュレチュロス","クレームブリュレチュロス","クリームブリュレ"],[[L,"ウエスタンランド","キャンプ・ウッドチャック・キッチン"],[L,"クリッターカントリー","グランマ・サラのキッチン"],[S,"アメリカンウォーターフロント","ドックサイドダイナー"],[S,"アメリカンウォーターフロント","ハドソンリバー・ハーベスト"],[S,"ポートディスカバリー","ベイサイド・テイクアウト"]],TDR+"food/2516/");
food("ル・フウズ・チュロス（アップルキャラメル）",["アップルキャラメルチュロス","りんごチュロス","アップルチュロス"],[[L,"ファンタジーランド","ラ・タベルヌ・ド・ガストン"],[L,"ファンタジーランド","ル・フウズ"]],TDR+"food/1293/");
food("デミグラス・チュロス（ポテト）",["ポテトチュロス","デミグラスチュロス"],[[S,"ミステリアスアイランド","リフレッシュメント・ステーション"]],TDR+"food/1334/");
food("ミッキーチュロス（シナモン）、ストロベリーアイス付き",["アイスチュロス","ストロベリーチュロス"],[[L,"トゥモローランド","トゥモローランド・テラス"]],TDR+"food/4430/");
food("スペシャルサンデー（ストロベリーソフトクリーム＆チュロス）",["チュロスサンデー","ストロベリーサンデー"],[[L,"ワールドバザール","アイスクリームコーン"]],TDR+"food/5154/");
food("テリヤキチキンレッグ",["チキンレッグ","照り焼きチキン"],[[L,"アドベンチャーランド","スキッパーズ・ギャレー"]],TDR+"food/16/");
food("ポークライスロール",["ポークライス","肉巻きおにぎり"],[[L,"ウエスタンランド","ペコスビル・カフェ"],[S,"ロストリバーデルタ","ミゲルズ・エルドラド・キャンティーナ"]],p=>TDR+(p===L?"tdl/restaurant/food/337/":"food/2724/"));
food("マイクメロンパン（クリーム入り）",["マイクメロンパン","メロンパン"],[[L,"ワールドバザール","スウィートハート・カフェ"],[S,"メディテレーニアンハーバー","マンマ・ビスコッティーズ・ベーカリー"]],TDR+"food/4000/");
food("チキンとトマトのカルツォーネ",["カルツォーネ"],[[L,"トゥモローランド","パン・ギャラクティック・ピザ・ポート"]],TDR+"food/292/");
food("ミニーマカロン（ストロベリー）",["マカロン","ミニーマカロン"],[[L,"ワールドバザール","フードブース（トゥモローランド側）"],[L,"クリッターカントリー","グランマ・サラのキッチン"],[L,"トゥーンタウン","ヒューイ・デューイ・ルーイのグッドタイム・カフェ"]],TDR+"food/5142/");
food("ミニーのリボンパン（チーズクリーム入り）",["リボンパン","ミニーパン"],[[L,"ワールドバザール","スウィートハート・カフェ"],[L,"アドベンチャーランド","ロイヤルストリート・ベランダ"],[L,"ファンタジーランド","マジカルマーケット"]],TDR+"food/5123/");
food("ホット苺オレ",["ホットいちごオレ","ホットストロベリーオレ"],[[L,"アドベンチャーランド","ザ・ガゼーボ"],[L,"クリッターカントリー","グランマ・サラのキッチン"],[L,"ファンタジーランド","トルバドールタバン"],[L,"トゥモローランド","プラズマ・レイズ・ダイナー"]],TDR+"tdl/restaurant/");
food("スプリングロール（エッグ＆シュリンプ）",["春巻き","スプリングロール"],[[L,"トゥーンタウン","ヒューイ・デューイ・ルーイのグッドタイム・カフェ"],[L,"トゥーンタウン","ミッキーのトレーラー"]],TDR+"tdl/restaurant/");
food("ユカタンソーセージドッグ",["ソーセージドッグ"],[[S,"ロストリバーデルタ","エクスペディション・イート"]],TDR+"tds/restaurant/");
food("ブラックペッパーてりやきチキンロール",["チキンロール","ブラックペッパーチキンロール"],[[S,"アメリカンウォーターフロント","ウォーターサイドテラス"]],TDR+"tds/restaurant/");
// Official daily calendar snapshot checked 2026-12-30; both requested dates have the same listed attraction closures.
// A scheduled opening is not live operating status.
const rideClosures={
 [L]:["ジャングルクルーズ：ワイルドライフ・エクスペディション","スイスファミリー・ツリーハウス","スプラッシュ・マウンテン","シンデレラのフェアリーテイル・ホール","ピーターパン空の旅","ホーンテッドマンション"],
 [S]:["ディズニーシー・エレクトリックレールウェイ（アメリカンウォーターフロント）","ディズニーシー・エレクトリックレールウェイ（ポートディスカバリー）","アリエルのプレイグラウンド","マーメイドラグーンシアター","センター・オブ・ジ・アース"]
};
const foodClosures={
 [L]:["フードブース（アドベンチャーランド側）","フレッシュフルーツオアシス","ラ・タベルヌ・ド・ガストン","ル・フウズ","ソフトランディング","パン・ギャラクティック・ピザ・ポート","キャリッジハウス・リフレッシュメント"],
 [S]:["ウォーターサイドテラス","テディ・ルーズヴェルト・ラウンジ テラス席","リバティ・ランディング・ダイナー","レストラン櫻",wagon("スカットルのスクーター前")]
};
const isTripDay=d=>d==="2027-01-15"||d==="2027-01-16";
const calendarURL=(p,d)=>TDR+base(p)+"/daily/calendar/"+d.replace(/-/g,"");
const foodLocationClosed=(l,d=visitDay)=>isTripDay(d)&&(foodClosures[l.park]||[]).some(n=>norm(n)===norm(l.store));
function scheduledRideState(item,d=visitDay){
 if(!isTripDay(d))return "unknown";
 const f=match(item.name,R,item.park);
 const hits=f?[f]:candidates(item.name,R,item.park).filter(x=>x.park===item.park);
 if(!hits.length)return "unknown";
 const shut=hits.filter(x=>(rideClosures[x.park]||[]).some(n=>norm(n)===norm(x.name))).length;
 return shut===hits.length?"closed":f?"planned":"unknown";
}
function manualRideKey(item,d=visitDay){return "disney-together:ride-confirm:"+cfg.SUPABASE_URL+":"+room?.id+":"+d+":"+item.id;}
function manualRideState(item,d=visitDay){
 if(d!==japanNow().date||!item.id||!room)return "";
 try{return localStorage.getItem(manualRideKey(item,d))||"";}catch{return "";}
}
function saveRideState(item,state){
 if(visitDay!==japanNow().date||!room||!item.id)return;
 try{if(state)localStorage.setItem(manualRideKey(item),state);else localStorage.removeItem(manualRideKey(item));}catch{}
}
function rideStatus(item,d=visitDay){
 const manual=manualRideState(item,d),state=scheduledRideState(item,d);
 if(manual==="open")return {closed:false,confirmed:true,label:"運営中（確認済）"};
 if(manual==="closed")return {closed:true,confirmed:false,label:"休止中（確認済）"};
 if(state==="closed")return {closed:true,confirmed:false,label:"休止予定"};
 if(state==="planned")return {closed:false,confirmed:false,label:"運営予定・当日要確認"};
 return {closed:false,confirmed:false,label:"運営状況は公式で確認"};
}
const foodNorm=s=>norm(s).replace(/の(?=きゃらめる|しょうゆ|みるく|かれー|そると|ぶらっく|はにー|こーん|すとろべりー|そるてぃ|ちぇだー|がーりっく|麻辣|まーらー|とりゅふ|ぽっぷこーん)/g,"");
const key=(s,t)=>t===F?foodNorm(s):norm(s);
const names=(x,t)=>[x.name,...x.aliases].map(s=>key(s,t));
function candidates(query,type,p){
 const q=key(query,type);if(!q)return [];
 const pool=type===F?foods:facilities.filter(x=>x.type===type);
 const exact=pool.filter(x=>names(x,type).includes(q));
 let hits=exact.length?exact:pool.filter(x=>names(x,type).some(n=>n.includes(q)));
 return hits.sort((a,b)=>Number((b.park===p||b.locations?.some(l=>l.park===p)))-Number((a.park===p||a.locations?.some(l=>l.park===p))));
}
function match(query,type,p){
 const q=key(query,type);if(!q)return null;
 const hits=candidates(query,type,p),exact=hits.filter(x=>names(x,type).includes(q));
 if(exact.length===1)return exact[0];
 if(exact.length>1){const local=exact.filter(x=>x.park===p);return local.length===1?local[0]:null;}
 return q.length>=3&&hits.length===1?hits[0]:null;
}
function foodMatches(name,p){
 // Broad food wishes intentionally expand to multiple flavors, but never to unrelated dishes.
 const q=norm(name);
 if(q===norm("ポップコーン"))return foods.filter(x=>x.name.startsWith("ポップコーン"));
 if([norm("チュロス"),norm("ミッキーチュロス")].includes(q))return foods.filter(x=>x.name.includes("チュロス"));
 const exact=match(name,F,p);return exact?[exact]:[];
}
function effectivePark(item){
 return item.type===F?item.park:(match(item.name,item.type,item.park)?.park||item.park);
}
function itemLocations(item){
 if(item.type===F){
  return foodMatches(item.name,item.park).flatMap(x=>x.locations.filter(l=>l.park===item.park).map(l=>({...l,label:l.store,menu:x.name,id:item.id,type:F,done:item.done,closed:foodLocationClosed(l),statusLabel:foodLocationClosed(l)?"店舗休止予定":"販売候補・当日要確認"})));
 }
 const f=match(item.name,item.type,item.park),status=item.type===R?rideStatus(item):null;
 if(f)return [{park:f.park,area:f.area,label:f.name,id:item.id,type:item.type,done:item.done,url:f.url,closed:status?.closed,statusLabel:status?.label}];
 if(item.type===R&&status?.closed){const matches=candidates(item.name,R,item.park).filter(x=>x.park===item.park);if(matches.length)return matches.map(f=>({park:f.park,area:f.area,label:f.name,id:item.id,type:item.type,done:item.done,url:f.url,closed:true,statusLabel:status.label}));}
 const area=areaDefs[item.park]?.find(([a])=>norm(a)===norm(item.place));
 return area?[{park:item.park,area:area[0],label:item.name,id:item.id,type:item.type,done:item.done,url:official(item.park,item.type),closed:status?.closed,statusLabel:status?.label}]:[];
}
const el=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!=null)e.textContent=content;return e;};
const cfg=window.DISNEY_CONFIG||{};
let sb=null,user=null,room=null,items=[],park=L,filter="すべて",priorityOnly=false,channel=null,focusId=null,focusArea=null,signedInId=null,loadSeq=0,refreshTimer=null,selection=null,authEpoch=0,roomLookup=null,authStarting=true;
let visitDay="2027-01-15",browseMode="";
const show=(id,on)=>$(id).hidden=!on;
// Only store a room identifier, per account and project. Supabase itself stores/refreshes the session.
// Never save a password, secret key, or invitation code in a separate client-side record.
const roomKey=uid=>"disney-together:last-room:"+cfg.SUPABASE_URL+":"+uid;
function readRoomId(uid){try{return localStorage.getItem(roomKey(uid));}catch{return null;}}
function rememberRoomId(uid,id){try{localStorage.setItem(roomKey(uid),String(id));}catch{}}
function forgetRoomId(uid){try{localStorage.removeItem(roomKey(uid));}catch{}}
function storageAvailable(){try{const key="disney-together:storage-probe";localStorage.setItem(key,"1");localStorage.removeItem(key);return true;}catch{return false;}}
const canPersist=storageAvailable();
const msg=(id,value)=>{const target=$(id);if(target)target.textContent=value;};
const icon=t=>({[R]:"🎢",[F]:"🍿",[H]:"✦",[B]:"🛍️"})[t]||"📍";
const styles=document.createElement("style");
styles.textContent=`
#magic-panel{background:#fffdf8;overflow:hidden}
#magic-panel h2{margin-bottom:6px}
.map-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.map-sub{font-size:12px;color:#6c7080;margin:0 0 12px;line-height:1.6}
.map-legend2{display:flex;flex-wrap:wrap;gap:8px;font-size:11px;color:#666d7b;margin:8px 0 10px}
.magic-atlas{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(4,minmax(79px,auto));gap:6px;padding:16px 9px 11px;background:radial-gradient(ellipse at 51% 49%,#366c7b 0,#1b405e 44%,#142943 85%);border:1px solid #ae955b;border-radius:18px;box-shadow:inset 0 0 22px #0d1c3590;isolation:isolate;overflow:hidden}
.magic-atlas:before{content:"";position:absolute;inset:7px;border:1px dashed #e4c68655;border-radius:13px;pointer-events:none;z-index:-1;background:radial-gradient(circle at 18% 20%,#fff8 1px,transparent 2px),radial-gradient(circle at 70% 65%,#fff8 1px,transparent 2px);background-size:31px 29px,41px 39px}
.magic-area{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0!important;padding:9px 3px!important;border:1px solid #d3bd82!important;border-radius:14px 12px 16px 12px!important;background:linear-gradient(160deg,#e8e0c4,#c5c8ae)!important;color:#263b41!important;box-shadow:0 3px 7px #0b203a55;font-size:10px!important;line-height:1.3!important;overflow-wrap:anywhere;white-space:normal!important;min-height:79px;cursor:pointer;text-align:center}
.magic-area:nth-of-type(3n){background:linear-gradient(160deg,#e5d0a6,#d3ab91)!important}
.magic-area.active{border:2px solid #fff2ac!important;outline:2px solid #dba94e;z-index:2}
.magic-area.has-pins{box-shadow:0 0 12px #fce7a570,0 4px 8px #12244266}
.magic-area .area-icon{font-size:23px;line-height:1.1}
.magic-area .area-name{font-size:10px;font-weight:800;line-height:1.35}
.magic-pin{border-radius:20px;padding:4px 6px;color:white;background:#273e68;font-size:11px;font-weight:800;line-height:1.2;display:inline-flex;gap:3px;align-items:center}
.magic-pin.food{background:#a94e34}.magic-pin.complete{background:#577156}
.atlas-decoration{color:#e8d49b;align-self:center;justify-self:center;text-align:center;font-size:17px;line-height:1.6;pointer-events:none}
.atlas-decoration small{display:block;color:#e8d49b;font-size:9px;font-weight:600}
.map-result{margin-top:12px;border:1px solid #e6d9bf;border-radius:12px;background:#fff;padding:10px;color:#28354c}
.map-result h3{margin:2px 0 8px;font-size:14px}
.map-result-row{display:grid;grid-template-columns:30px minmax(0,1fr);gap:7px;align-items:start;border-top:1px solid #eae4db;padding:9px 0;font-size:12px}
.map-result-row strong{display:block;font-size:13px;overflow-wrap:anywhere}
.map-result-row small{display:block;color:#717887;margin:4px 0;line-height:1.45}
.map-result a,.map-note a{color:#315b80;font-size:12px;text-decoration:underline;text-underline-offset:2px}
.map-note{font-size:11px;color:#77746c;line-height:1.6;margin:9px 0 0}
.map-clear,.map-jump{background:#f1e8d5!important;color:#31435b!important;font-size:12px!important;padding:8px 10px!important;min-height:34px!important;line-height:1.2}
.map-jump{display:inline-block;margin:7px 0 0}
#placePreview{font-size:12px;line-height:1.6;background:#f7f1e3;border:1px solid #e8dec9;border-radius:10px;padding:9px 11px;margin:6px 0;color:#534b3a}
#placePreview b{color:#283f5a}
#matchChoices{display:grid;gap:5px;margin:6px 0 10px}
#matchChoices button{background:#fff!important;color:#293e59!important;text-align:left!important;border:1px solid #d9dce2!important;padding:8px!important;font-size:12px!important;white-space:normal!important;line-height:1.45}
#matchChoices button span{display:block;font-size:10px;color:#747a83}
#addStatus{font-size:12px;color:#9a4b37;margin-top:7px}
#magic-panel [hidden],#matchChoices[hidden]{display:none!important}
.sync-state{font-size:11px;color:#6c737d;margin:8px 0 0}
@media(min-width:520px){.magic-atlas{grid-template-rows:repeat(4,93px);gap:10px;padding:18px}.magic-area .area-name{font-size:12px}}
`;
document.head.append(styles);
const statusStyle=el("style");
statusStyle.textContent=`
#visitBar{margin:0 0 12px;padding:10px 12px;background:#fffdf8;border:1px solid #e1d6c5;border-radius:14px;color:#303b50}
#visitBar[hidden],#foodBrowse[hidden]{display:none!important}
.visit-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px;font-weight:700}
.visit-days,.catalog-buttons{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}
.visit-days button,.catalog-buttons button{flex:1;min-width:0;background:#f1e9df!important;color:#383e54!important;border:1px solid #e4d6c5!important;font-size:12px!important;padding:8px 7px!important;border-radius:9px!important}
.visit-days button[aria-pressed=true],.catalog-buttons button[aria-pressed=true]{background:#344765!important;color:#fff!important;border-color:#344765!important}
.visit-note{font-size:10px;line-height:1.5;color:#686b79;margin:3px 0 0}
#visitBar a{font-size:11px;color:#315b80;text-decoration:underline}
.status-pill{display:inline-block;font-size:10px;font-weight:700;border-radius:20px;background:#e6eee5;color:#365644;padding:4px 7px;margin:4px 4px 4px 0;line-height:1.3}
.status-pill.closed{background:#e9e5e5;color:#74535a}
.magic-pin.closed{background:#77717a!important}
.ride-status-control{font-size:12px!important;max-width:100%;min-height:36px;margin:3px 0 6px}
#matchChoices{max-height:320px;overflow:auto;overscroll-behavior:contain}
.item input:disabled{opacity:.4;cursor:not-allowed}
`;
document.head.append(statusStyle);
const visitBar=el("section");visitBar.id="visitBar";
visitBar.innerHTML='<div class="visit-head"><span>✦ 旅の日付</span><a id="visitOfficial" target="_blank" rel="noopener noreferrer">公式運営カレンダー ↗</a></div><div class="visit-days"><button type="button" data-day="2027-01-15">1/15（金）</button><button type="button" data-day="2027-01-16">1/16（土）</button></div><p class="visit-note" id="visitNote"></p>';
$("planner").querySelector(".park-tabs").after(visitBar);
for(const b of visitBar.querySelectorAll("button[data-day]"))b.onclick=()=>{visitDay=b.dataset.day;refreshPreview();render();};
function renderVisitBar(){
 const view=$("planner").dataset.view;
 visitBar.hidden=view==="plan"||view==="album"||(view==="map"&&mapMode==="memory");
 for(const b of visitBar.querySelectorAll("button[data-day]"))b.setAttribute("aria-pressed",String(b.dataset.day===visitDay));
 $("visitOfficial").href=calendarURL(park,visitDay);
 $("visitNote").textContent="12/30確認の公式休止予定。運営・販売の急な変更は当日公式アプリで確認してね。";
}
function statusPill(label,closed){return el("span","status-pill"+(closed?" closed":""),label);}
function storeSummary(rows){const shut=rows.filter(l=>foodLocationClosed(l)).length;return rows.length+"か所"+(shut?"（"+shut+"か所休止予定）":"");}

const originalPlace=$("itemPlace"); if(originalPlace){originalPlace.closest("label").hidden=true;originalPlace.closest("label").style.display="none";originalPlace.disabled=true;}
$("itemName").placeholder="例：インディージョーンズ、キャラメルポップコーン";
const preview=el("div","",null);preview.id="placePreview";preview.setAttribute("aria-live","polite");
const choices=el("div","",null);choices.id="matchChoices";choices.hidden=true;
const foodBrowse=el("div","catalog-buttons");foodBrowse.id="foodBrowse";
$("itemName").closest("label").after(foodBrowse,preview,choices);
function catalogButtons(type){
 foodBrowse.replaceChildren();foodBrowse.hidden=type!==F&&type!==R;
 const options=type===F?[["popcorn","🍿 ポップコーン","ポップコーン"],["churros","チュロス","チュロス"],["other","食べ歩き",""]]:type===R?[["rides","🎢 アトラクション一覧",""]]:[];
 for(const [mode,label,value] of options){
  const b=el("button","",label);b.type="button";b.setAttribute("aria-pressed",String(browseMode===mode));b.onclick=()=>{browseMode=browseMode===mode?"":mode;selection=null;$("itemName").value=browseMode?value:"";refreshPreview();};foodBrowse.append(b);
 }
}

const addStatus=el("p","",null);addStatus.id="addStatus";addStatus.setAttribute("role","status");$("addForm").append(addStatus);
const mapPanel=el("section","panel");mapPanel.id="magic-panel";
mapPanel.innerHTML='<div class="map-top"><h2>ふたりの魔法のマップ</h2><button type="button" class="map-clear" id="mapReset" hidden>全体に戻る</button></div><div class="map-mode-switch" role="group" aria-label="マップの表示切替"><button type="button" id="mapPlanMode" aria-pressed="true"><span aria-hidden="true">⌖</span> 行きたい場所</button><button type="button" id="mapPhotoMode" aria-pressed="false"><span aria-hidden="true">▣</span> 思い出マップ</button></div><div class="map-context"><p class="map-sub" id="mapSubtitle"></p><div class="map-legend2" id="mapPinLegend"><span>📍 場所</span><span>🍿 フード</span><span>✓ 達成</span><span>● 休止予定</span></div><span id="mapMemoryProgress" class="map-memory-progress" hidden></span></div><div id="magicAtlas" class="magic-atlas" aria-label="パークのエリア概略図"></div><div id="collageBar" class="collage-launch" hidden><button type="button" id="collageOpen">✦ 思い出マップを画像保存</button></div><section id="mapMemoryPanel" class="map-memory-panel" aria-label="エリアの思い出"></section><div id="mapResults" class="map-result" aria-live="polite"></div><p class="map-note" id="mapOfficialNote">エリアの位置関係をイメージしたオリジナル概略図です。正確な施設位置・徒歩経路ではありません。フードは2026年12月30日確認の掲載情報で、営業・販売状況は当日公式情報を確認してね。<br><a id="officialMap" target="_blank" rel="noopener noreferrer">公式パークマップ</a> ／ <a id="officialFood" target="_blank" rel="noopener noreferrer">公式フード一覧</a></p>';
$("itemsList").closest("section").after(mapPanel);
const sync=el("p","sync-state","");sync.id="syncState";$("roomMessage").after(sync);
const retryRoom=el("button","map-clear","参加済みルームを再確認");retryRoom.type="button";retryRoom.hidden=true;retryRoom.style.display="none";$("roomMessage").after(retryRoom);
function showRoomRetry(on){retryRoom.hidden=!on;retryRoom.style.display=on?"inline-block":"none";}
retryRoom.onclick=()=>{if(user&&!room)restoreRoom(user.id,authEpoch);};
const storageNote=el("p","map-note","このブラウザではログイン状態を保存できない可能性があります。通常のSafariまたはホーム画面に追加した同じアプリで開いてね。");storageNote.hidden=canPersist;storageNote.style.display=canPersist?"none":"block";$("authMessage").after(storageNote);
function choosePark(p){park=p;focusId=null;focusArea=null;selection=null;browseMode="";document.querySelectorAll(".park-tab").forEach(x=>x.classList.toggle("active",x.dataset.park===p));refreshPreview();}
function selectedMatch(){const type=$("itemType").value;const q=$("itemName").value;return selection&&selection.type===type&&selection.query===q?selection.value:match(q,type,park);}
function refreshPreview(){
 const type=$("itemType").value,q=$("itemName").value.trim(),m=selectedMatch();
 preview.replaceChildren();choices.replaceChildren();choices.hidden=true;catalogButtons(type);
 if(!q){
  preview.textContent=type===F?"食べたいものを入力、または上のカテゴリから選んでね。":type===R?"施設名を入力、または一覧で運営予定を確認してね。":"施設名を入れるとパーク・エリアを自動で表示するよ。";
 }else if(type===F){
  const fs=m?[m]:foodMatches(q,park),here=fs.flatMap(f=>f.locations).filter(l=>l.park===park),other=fs.flatMap(f=>f.locations).filter(l=>l.park!==park);
  preview.textContent=here.length?(park+"：販売候補 "+storeSummary(here)):(other.length?other[0].park+"に販売候補があります。追加するとそちらへ切り替わります。":"販売場所が見つからなくても登録できるよ。");
 }else if(m){
  preview.textContent="📍 "+m.park+" ／ "+m.area;
  if(type===R){const r=rideStatus({name:m.name,park:m.park});preview.append(statusPill(r.label,r.closed));}
 }else preview.textContent="場所未登録。候補があれば選んでね（そのまま追加もできます）。";
 if(m)return;
 let hits=[];
 if(type===F&&browseMode==="other")hits=foods.filter(x=>!x.name.startsWith("ポップコーン")&&!x.name.includes("チュロス")&&x.locations.some(l=>l.park===park));
 else if(type===R&&browseMode==="rides")hits=facilities.filter(x=>x.type===R&&x.park===park);
 else if(type===F&&["popcorn","churros"].includes(browseMode))hits=foodMatches(q,park).filter(x=>x.locations.some(l=>l.park===park));
 else if(q)hits=candidates(q,type,park);
 if(!hits.length)return;
 choices.hidden=false;
 for(const x of hits){
  const b=el("button",null,x.name);b.type="button";
  const sub=el("span",null,type===F?Array.from(new Set(x.locations.map(l=>l.park))).map(p=>p+" "+storeSummary(x.locations.filter(l=>l.park===p))).join(" ／ "):x.park+" ／ "+x.area);
  b.append(sub);
  if(type===R){const r=rideStatus({name:x.name,park:x.park});b.append(statusPill(r.label,r.closed));}
  b.onclick=()=>{$("itemName").value=x.name;browseMode="";selection={type,query:x.name,value:x};refreshPreview();};choices.append(b);
 }
}
function mapPins(){
 const pool=items.filter(x=>effectivePark(x)===park);
 if(focusId){const item=pool.find(x=>String(x.id)===String(focusId));if(item)return itemLocations(item);focusId=null;}
 return pool.filter(x=>x.type!==F).flatMap(itemLocations);
}
function renderMap(){
 const atlas=$("magicAtlas"),result=$("mapResults");
 const memoryMode=mapMode==="memory";renderVisitBar();
 const pins=memoryMode?[]:mapPins(),focused=!memoryMode&&focusId?items.find(x=>String(x.id)===String(focusId)):null;
 const parkMemories=memoryMode?mapMemories(park):[];
 mapPanel.dataset.mapMode=mapMode;atlas.dataset.mode=mapMode;
 $("mapPlanMode").setAttribute("aria-pressed",String(!memoryMode));$("mapPhotoMode").setAttribute("aria-pressed",String(memoryMode));
 $("mapPinLegend").hidden=memoryMode;$("mapMemoryProgress").hidden=!memoryMode;
 $("mapMemoryPanel").hidden=!memoryMode;result.hidden=memoryMode;$("mapOfficialNote").hidden=memoryMode;
 $("collageBar").hidden=!memoryMode;$("collageOpen").disabled=!adventureAvailable||![L,S].some(p=>mapMemories(p).some(r=>r.has_photo));
 $("mapMemoryProgress").textContent=adventureAvailable?new Set(parkMemories.filter(x=>x.has_photo).map(memoryArea)).size+" / "+areaDefs[park].length+" エリアに写真":"";

 atlas.replaceChildren();result.replaceChildren();
 $("mapReset").hidden=!focusArea&&(!focusId||memoryMode);
 $("mapSubtitle").textContent=memoryMode?"エリアをタップして、お気に入りの写真を1枚選ぼう。":focused?(focused.type===F?"🍿 "+focused.name+" の販売候補":"📍 "+focused.name+" の場所"):"エリアをタップして詳しい場所を確認。";
 $("officialMap").href=TDR+base(park)+"/map.html";$("officialFood").href=TDR+base(park)+"/restaurant/";
 for(const [area,symbol,col,row] of areaDefs[park]){
  const aPins=pins.filter(x=>x.area===area),aMemories=parkMemories.filter(x=>memoryArea(x)===area),cover=mapCover(aMemories);
  const tile=el("button","magic-area"+(memoryMode?" memory-area":"")+(aPins.length?" has-pins":"")+(focusArea===area?" active":""));
  tile.type="button";tile.style.gridColumn=String(col+1);tile.style.gridRow=String(row+1);
  tile.dataset.area=area;tile.setAttribute("aria-label",area+(memoryMode?"、思い出"+aMemories.length+"件":"、行きたい場所"+aPins.length+"件"));tile.setAttribute("aria-pressed",String(focusArea===area));
  if(memoryMode){
   const frame=el("span","map-photo-frame");
   const placeholder=el("span","map-photo-placeholder",cover?"· · ·":aMemories.length?"♡":"＋");placeholder.setAttribute("aria-hidden","true");frame.append(placeholder);
   const name=el("span","area-name",area);
   let badge=null;if(aMemories.length>1||(!cover&&aMemories.length)){badge=el("span","memory-pin",String(aMemories.length));frame.append(badge);}
   tile.append(frame,name);
   if(cover){
    const scope=adventureScope;
    photoFor(cover).then(src=>{
     if(scope!==adventureScope||!tile.isConnected||mapMode!=="memory")return;
     if(!src){placeholder.textContent="♡";return;}
     const img=el("img","map-cover-photo");img.alt="";img.decoding="async";
     const loaded=()=>{
      if(scope!==adventureScope||!tile.isConnected||mapMode!=="memory")return;
      tile.classList.add("has-memory-photo");name.hidden=true;if(badge)badge.hidden=true;placeholder.hidden=true;
     };
     img.onload=loaded;img.onerror=()=>{if(tile.isConnected){tile.classList.remove("has-memory-photo");name.hidden=false;if(badge)badge.hidden=false;placeholder.hidden=false;placeholder.textContent="♡";}};
     frame.prepend(img);img.src=src;
     if(img.complete&&img.naturalWidth)loaded();
    });
   }
  }else{
   tile.append(el("span","area-icon",symbol),el("span","area-name",area));
   if(aPins.length){
    const done=aPins.every(x=>x.done),foodPin=aPins.every(x=>x.type===F),closed=aPins.filter(x=>x.closed&&!x.done).length,active=aPins.length-closed;
    if(active)tile.append(el("span","magic-pin"+(foodPin?" food":"")+(done?" complete":""),(done?"✓":foodPin?"🍿":"📍")+" "+active));
    if(closed)tile.append(el("span","magic-pin closed","休止 "+closed));
   }
  }
  tile.onclick=()=>{
   focusArea=focusArea===area?null:area;mapMemoryLimit=6;renderMap();
   if(mapMode==="memory"&&focusArea&&!$("mapMemoryPanel").hidden)$("mapMemoryPanel").scrollIntoView({behavior:"smooth",block:"nearest"});
  };
  atlas.append(tile);
 }
 const deco=el("div","atlas-decoration","✦");
 deco.style.gridColumn="2";deco.style.gridRow=park===L?"2 / span 2":"3";
 deco.append(el("small","",park===L?"魔法の広場":"星の海"));
 atlas.append(deco);
 const start=el("div","atlas-decoration","⬆");start.style.gridColumn="3";start.style.gridRow="4";start.append(el("small","","入口側"));atlas.append(start);
 if(memoryMode){renderMapMemories(parkMemories);return;}
 $("mapMemoryPanel").replaceChildren();
 const visible=focusArea?pins.filter(x=>x.area===focusArea):pins;
 const head=el("h3",null,focusArea?focusArea+" · "+visible.length+"件":focused?(focused.type===F?"販売店舗 "+visible.length+"か所":"場所 "+visible.length+"件"):"ふたりの行きたい場所 "+visible.length+"件");
 result.append(head);
 if(!visible.length){
  const note=el("p","map-sub",focused?(focused.type===F?"このパークで該当する販売情報が見つかりません。公式サイトでも確認してね。":"この施設の位置は未登録です。公式マップで確認してね。"):focusArea?"このエリアにはまだ印がありません。":"施設を追加すると自動でピンが表示されるよ。フードはリストから選んでね。");
  result.append(note);
 }
 visible.forEach(pin=>{
  const row=el("div","map-result-row");row.append(el("span","magic-pin"+(pin.type===F?" food":"")+(pin.closed&&!pin.done?" closed":""),pin.done?"✓":pin.closed?"休":icon(pin.type)));
  const detail=el("div");detail.append(el("strong",null,pin.label),el("small",null,pin.area+(pin.menu?" ／ "+pin.menu:"")));
  if(pin.statusLabel)detail.append(statusPill(pin.statusLabel,pin.closed));
  const link=el("a",null,"公式情報を確認");link.href=pin.url;link.target="_blank";link.rel="noopener noreferrer";detail.append(link);row.append(detail);result.append(row);
 });
}
function focusItem(item){
 const p=effectivePark(item);if(p!==park)choosePark(p);
 mapMode="plan";focusId=item.id;focusArea=null;showDesignView("map",false);renderMap();mapPanel.scrollIntoView({behavior:"smooth",block:"start"});
}
$("mapReset").onclick=()=>{focusId=null;focusArea=null;renderMap();};
function render(){
 const all=items.filter(x=>effectivePark(x)===park),eligible=all.filter(x=>x.done||x.type!==R||!rideStatus(x).closed),done=all.filter(x=>x.done).length,pct=eligible.length?Math.round(done/eligible.length*100):0;
 msg("progressPercent",pct+"%");$("progressBar").style.width=pct+"%";msg("progressText",done+" 件クリア / 全 "+eligible.length+" 件"+(all.length>eligible.length?"（休止 "+(all.length-eligible.length)+"件除外）":""));
 const count=t=>{const a=eligible.filter(x=>x.type===t);return a.filter(x=>x.done).length+"/"+a.length;};
 msg("foodCount",count(F));msg("rideCount",count(R));msg("spotCount",count(H));
 const shown=all.filter(x=>(filter==="すべて"||x.type===filter)&&(!priorityOnly||x.priority));
 const list=$("itemsList");list.replaceChildren();
 if(!shown.length)list.append(el("div","empty","✨ まだ項目がありません。行きたい場所や食べたいものを追加してね。"));
 shown.forEach(x=>{
  const locs=itemLocations(x),card=el("div","item"+(x.done?" done":"")),check=el("input");check.type="checkbox";check.checked=!!x.done;check.setAttribute("aria-label",x.name+"を達成");const status=x.type===R?rideStatus(x):null;check.disabled=!!(status?.closed&&!x.done);check.onchange=()=>toggleItem(x,check.checked);
  const info=el("div");info.append(el("div","item-title",x.name),el("span","tag",x.type));if(x.priority)info.append(el("span","tag gold","⭐ 絶対行きたい"));
  const caption=x.type===F?(locs.length?"🍿 販売候補 "+storeSummary(locs):"販売場所未登録"):(locs.length?"📍 "+locs[0].area:"📍 "+(x.place||"場所未登録"));
  info.append(el("div","item-meta",caption));
  if(status){
   info.append(statusPill(status.label,status.closed));
   if(visitDay===japanNow().date){
    const selector=el("select","ride-status-control");selector.setAttribute("aria-label",x.name+" の当日運営状況");
    for(const [value,label] of [["","当日確認（公式アプリ）"],["open","運営中（確認済）"],["closed","休止中（確認済）"]]){const opt=el("option","",label);opt.value=value;selector.append(opt);}
    selector.title="当日確認の状態はこの端末に保存されます";selector.value=manualRideState(x);selector.onchange=()=>{saveRideState(x,selector.value);render();};info.append(selector);
   }
  }
  if(x.done)info.append(el("div","item-meta","✓ 達成！"));
  const jump=el("button","map-jump",x.type===F?"販売場所を地図で見る":"地図で見る");jump.type="button";jump.onclick=()=>focusItem(x);info.append(jump);
  if(x.done)info.append(button("📷 思い出に残す",()=>openMemory(null,x),"map-jump"));
  const del=el("button","delete","✕");del.type="button";del.setAttribute("aria-label",x.name+"を削除");del.onclick=()=>deleteItem(x);card.append(check,info,del);list.append(card);
 });
 renderMap();
 renderNext();
 updateDesignHome();
}
// Adventure diary: isolated additive data, member-only visibility via the companion SQL.
const ADVENTURE_TABLE="disney_adventure_entries";
const META="id,room_id,created_by,kind,title,entry_date,start_time,end_time,category,park,note,linked_item,done,has_photo,updated_at,created_at";
const TRIP_DAYS=["2027-01-15","2027-01-16"];
const jstFormatter=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function japanNow(date=new Date()){
 const p=Object.fromEntries(jstFormatter.formatToParts(date).map(x=>[x.type,x.value]));
 return {date:p.year+"-"+p.month+"-"+p.day,time:p.hour+":"+p.minute};
}
const prettyDate=date=>{const [y,m,d]=date.split("-");return Number(m)+"/"+Number(d)+(y!=="2027"?" ("+y+")":"");};
const timeText=t=>String(t||"").slice(0,5);
const day0=japanNow().date;if(isTripDay(day0))visitDay=day0;
let adventureRows=[],adventureAvailable=false,adventureError="",adventureBusy=false,adventureSeq=0,adventureScope=0,planEdit=null,memoryEdit=null,albumLimit=8;
let adventureDay=TRIP_DAYS.includes(day0)?day0:TRIP_DAYS[0],albumDay="",nextPark=null,nextArea="",birthdayPreview=false,birthdayDismissed=false;
let mapMode="plan",mapMemoryLimit=6,memoryReturn=null,coverBusy=false;
const photos=new Map();
const MEMORY_AREA_PREFIX="思い出：";
function validMemoryArea(p,a){return (areaDefs[p]||[]).some(([name])=>name===a);}
function memoryArea(row){
 const area=String(row.category||"").startsWith(MEMORY_AREA_PREFIX)?row.category.slice(MEMORY_AREA_PREFIX.length):"";
 return row.kind==="memory"&&validMemoryArea(row.park,area)?area:"";
}
function memoryCategory(p,a){return validMemoryArea(p,a)?MEMORY_AREA_PREFIX+a:"思い出";}
function mapMemories(p){
 return adventureAvailable?adventureRows.filter(x=>x.kind==="memory"&&x.park===p&&memoryArea(x)).sort((a,b)=>b.entry_date.localeCompare(a.entry_date)||String(b.created_at).localeCompare(String(a.created_at))):[];
}
// "done" is only a completion flag for plan rows. For memory rows it is a
// backward-compatible representative-photo marker, scoped to the room and area.
// On a concurrent selection, use the most recently selected marked row.
function mapCover(rows){
 const withPhoto=rows.filter(r=>r.kind==="memory"&&r.has_photo);
 const marked=withPhoto.filter(r=>r.done).sort((a,b)=>String(b.updated_at||"").localeCompare(String(a.updated_at||""))||String(b.id).localeCompare(String(a.id)));
 return marked[0]||withPhoto[0]||null;
}
async function selectMapCover(row){
 if(coverBusy||!adventureAvailable||!room||!user||!row.has_photo||row.kind!=="memory"||!memoryArea(row))return;
 const rid=room.id,scope=adventureScope,area=memoryArea(row),p=row.park;
 const peers=mapMemories(p).filter(r=>memoryArea(r)===area);
 if(!peers.some(r=>r.id===row.id&&r.has_photo))return;
 const live=()=>scope===adventureScope&&room?.id===rid;
 coverBusy=true;
 for(const b of $("mapMemoryPanel").querySelectorAll(".map-cover-select"))b.disabled=true;
 msg("mapMemoryMessage","選んだ写真を保存中…");
 try{
  // Select first so a failed request never clears the previous selection.
  const stamp=new Date(Math.max(Date.now(),...peers.map(r=>(Date.parse(r.updated_at)||0)+1))).toISOString();
  const {data,error}=await sb.from(ADVENTURE_TABLE).update({done:true,updated_at:stamp}).eq("room_id",rid).eq("kind","memory").eq("park",p).eq("category",memoryCategory(p,area)).eq("id",row.id).eq("has_photo",true).select("id").maybeSingle();
  if(error)throw error;if(!data?.id)throw new Error("写真が更新されています。もう一度選んでね。");
  if(!live())return;
  // Clear older marks only. Never clear a newer concurrent selection from another device.
  const {error:cleanupError}=await sb.from(ADVENTURE_TABLE).update({done:false}).eq("room_id",rid).eq("kind","memory").eq("park",p).eq("category",memoryCategory(p,area)).eq("done",true).neq("id",row.id).lte("updated_at",stamp);
  if(!live())return;
  coverBusy=false;
  await loadAdventure();
  if(!live())return;
  const chosen=mapCover(mapMemories(p).filter(r=>memoryArea(r)===area));
  if(chosen?.id===row.id){
   designToast("マップに写真を飾ったよ♡");
   if(mapMode==="memory"&&park===p&&focusArea===area){focusArea=null;mapMemoryLimit=6;renderMap();$("magicAtlas").scrollIntoView({behavior:"smooth",block:"nearest"});}
  }else if(cleanupError)designToast("写真を保存したよ。マップを再確認してね。");
  else designToast("共有マップが更新されたよ。今の写真を確認してね。");
 }catch(e){if(live()){coverBusy=false;await loadAdventure();if(live())designToast(e.message||"写真を選べませんでした。");}}
 finally{if(live()){coverBusy=false;for(const b of $("mapMemoryPanel").querySelectorAll(".map-cover-select"))if(b.getAttribute("aria-pressed")!=="true")b.disabled=false;}}
}
function setMemoryAreas(p,area=""){
 const select=$("memoryArea");select.replaceChildren();
 const blank=el("option","","エリアを選択しない");blank.value="";select.append(blank);
 for(const [name] of areaDefs[p]||[]){const option=el("option","",name);option.value=name;select.append(option);}
 select.value=validMemoryArea(p,area)?area:"";
}
function openMapMemory(row=null){
 if(!focusArea||!adventureAvailable)return;
 openMemory(row,null,{park,area:focusArea});
}
function returnFromMapMemory(p,area){
 memoryReturn=null;choosePark(p);mapMode="memory";focusArea=validMemoryArea(p,area)?area:null;mapMemoryLimit=6;showDesignView("map",false);render();$("mapMemoryPanel").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function renderMapMemories(rows){
 const panel=$("mapMemoryPanel");panel.replaceChildren();
 if(!adventureAvailable){panel.append(el("p","map-memory-hint",adventureError?"共有アルバムを読み込めません。":"思い出を読み込み中…"));return;}
 if(!focusArea){panel.hidden=true;return;}
 const here=rows.filter(x=>memoryArea(x)===focusArea);
 const header=el("div","map-memory-head");
 header.append(el("div","map-memory-title",focusArea),button("＋ 追加",()=>openMapMemory(),"map-memory-add"));panel.append(header);
 if(!here.length){panel.append(el("p","map-memory-hint","まだ思い出はありません。ふたりの記念写真を残そう。"));return;}
 const favorite=mapCover(here);
 if(favorite)panel.append(el("p","map-memory-hint","好きな1枚を選ぶと、ふたりのマップに飾られます。"));
 // Keep the current cover first while still retaining all other memories.
 const ordered=favorite?[favorite,...here.filter(row=>row.id!==favorite.id)]:here;
 const grid=el("div","album-grid map-memory-grid");
 for(const row of ordered.slice(0,mapMemoryLimit))grid.append(memoryCard(row,()=>openMapMemory(row),()=>removeEntry(row,"mapMemoryMessage"),true,favorite?.id===row.id));
 panel.append(grid);
 const status=el("p","adventure-error");status.id="mapMemoryMessage";status.setAttribute("role","status");panel.append(status);
 if(here.length>mapMemoryLimit)panel.append(button("もっと見る",()=>{mapMemoryLimit+=6;renderMapMemories(mapMemories(park));}));
}
function setMapMode(mode){
 if(mode!==mapMode){mapMode=mode;focusId=null;focusArea=null;mapMemoryLimit=6;renderMap();}
}
$("mapPlanMode").onclick=()=>setMapMode("plan");$("mapPhotoMode").onclick=()=>setMapMode("memory");

// The rendered image is private to the device; cover choices live in the shared map.
let collageMode=L,collageToken=0,collageBusy=false,collagePage="select",collageUrl="",collageFile=null,collageSignature="",collageFocus=null;
const collageDialog=el("div","collage-dialog");
collageDialog.id="collageDialog";collageDialog.hidden=true;collageDialog.setAttribute("role","dialog");collageDialog.setAttribute("aria-modal","true");collageDialog.setAttribute("aria-labelledby","collageTitle");
collageDialog.innerHTML='<div class="collage-sheet"><div class="collage-header"><h2 id="collageTitle">ふたりのフォトマップ</h2><button id="collageClose" type="button" aria-label="閉じる">×</button></div><div id="collageSelect"><div class="collage-segments" role="group" aria-label="保存するパーク"><button id="collageLand" type="button">ランド</button><button id="collageSea" type="button">シー</button><button id="collageBoth" type="button">両パーク</button></div><p class="collage-help">現在マップに飾っている写真をそのまま1枚にするよ。</p><p id="collageCount" class="collage-count"></p><button type="button" id="collageMake" class="collage-primary">プレビューを作る</button></div><div id="collagePreview" hidden><img id="collageImage" class="collage-preview-img" alt="完成したフォトマップ"><div class="collage-save-actions"><button id="collageSave" class="collage-primary" type="button">画像を保存・共有</button><a id="collageDownload" class="collage-download" download="disney_together_memories.jpg">ダウンロード</a></div><p class="collage-help">iPhoneでは共有メニューの「画像を保存」を選択。使えない場合はダウンロード、または画像を長押しして保存してね。</p><button type="button" id="collageBack" class="collage-secondary">パークを選び直す</button></div><p id="collageStatus" class="collage-status" role="status" aria-live="polite"></p></div>';
document.body.append(collageDialog);
const collageKey=(p,a)=>p+"/"+a;
function collageParkList(){return collageMode==="both"?[L,S]:[collageMode];}
function collageGroups(p){
 const all=mapMemories(p).filter(x=>x.has_photo);
 return areaDefs[p].map(([area])=>({park:p,area,key:collageKey(p,area),rows:all.filter(x=>memoryArea(x)===area)})).filter(g=>g.rows.length);
}
function currentCollageGroups(){return collageParkList().flatMap(collageGroups);}
function allCollageGroups(){return [L,S].flatMap(collageGroups);}
function collageDataSignature(){return JSON.stringify(allCollageGroups().map(g=>{const r=mapCover(g.rows);return [g.key,r?.id,r?.updated_at];}));}
function selectedCollageRows(){return currentCollageGroups().flatMap(g=>{const row=mapCover(g.rows);return row?[{...g,row}]:[];});}
function releaseCollageImage(){
 if(collageUrl){URL.revokeObjectURL(collageUrl);collageUrl="";}
 collageFile=null;$("collageImage").removeAttribute("src");$("collageDownload").removeAttribute("href");
}
function closeCollage(){
 collageToken++;collageBusy=false;collageDialog.hidden=true;document.body.classList.remove("collage-open");releaseCollageImage();
 collageSignature="";collagePage="select";msg("collageStatus","");
 if(collageFocus?.isConnected)collageFocus.focus();collageFocus=null;
}
function openCollage(){
 if(!room||!adventureAvailable||!allCollageGroups().length)return;
 collageToken++;collageMode=collageGroups(park).length?park:park===L?S:L;collageBusy=false;collagePage="select";collageSignature=collageDataSignature();collageFocus=$("collageOpen");
 releaseCollageImage();collageDialog.hidden=false;document.body.classList.add("collage-open");msg("collageStatus","");renderCollage();
 $("collageClose").focus();
}
function setCollageMode(mode){
 if(collageBusy)return;collageMode=mode;msg("collageStatus","");renderCollage();
}
function renderCollage(){
 if(collageDialog.hidden)return;
 $("collageSelect").hidden=collagePage!=="select";$("collagePreview").hidden=collagePage!=="preview";
 if(collagePage!=="select")return;
 for(const [id,value] of [["collageLand",L],["collageSea",S],["collageBoth","both"]]){
  $(id).setAttribute("aria-pressed",String(collageMode===value));$(id).disabled=collageBusy;
 }
 const selected=selectedCollageRows();
 $("collageCount").textContent=selected.length?selected.length+" エリアの写真で作成":"まだエリア写真がありません。";
 $("collageMake").disabled=collageBusy||!selected.length;
 $("collageMake").textContent=collageBusy?"画像を作成中…":"プレビューを作る";
}
function refreshCollageAfterSync(){
 if(collageDialog.hidden)return;
 if(!adventureAvailable||!room){closeCollage();return;}
 const sig=collageDataSignature();if(sig===collageSignature)return;
 collageSignature=sig;collageToken++;collageBusy=false;releaseCollageImage();collagePage="select";
 msg("collageStatus","マップが更新されたよ。新しい画像を作成してね。");renderCollage();
}
function collageLoadImage(src){
 return new Promise((resolve,reject)=>{
  const img=new Image();img.onload=()=>img.naturalWidth&&img.naturalHeight?resolve(img):reject(new Error("写真を読み込めません"));img.onerror=()=>reject(new Error("写真を読み込めません"));img.src=src;
 });
}
function roundedPath(ctx,x,y,w,h,r){
 r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
}
function drawCollageCanvas(parkList,images){
 const w=1200,margin=66,gap=16,tileW=(w-margin*2-gap*2)/3,tileH=232,gridH=tileH*4+gap*3,sectionH=gridH+86,top=176,h=top+parkList.length*sectionH+52;
 const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext("2d");if(!ctx)throw new Error("画像を作成できません。");
 const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,"#182744");bg.addColorStop(.55,"#343454");bg.addColorStop(1,"#563b58");ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle="#c9a86d";ctx.lineWidth=2;roundedPath(ctx,26,26,w-52,h-52,24);ctx.stroke();
 // A quiet star field is drawn under all photos; it never obscures the images.
 for(let i=0;i<100;i++){const x=48+(i*197+23)%(w-96),y=48+(i*319+17)%(h-96);ctx.globalAlpha=.11+(i%4)*.07;ctx.fillStyle="#fff0c5";ctx.beginPath();ctx.arc(x,y,1.5+(i%3)*.6,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;ctx.textAlign="center";ctx.fillStyle="#fff4db";ctx.font="54px Georgia, serif";ctx.fillText("Disney Together",w/2,101);ctx.font="24px -apple-system, BlinkMacSystemFont, sans-serif";ctx.fillStyle="#e3c38c";ctx.fillText("2027.01.15 — 01.16",w/2,143);
 for(let j=0;j<parkList.length;j++){
  const p=parkList[j],sectionTop=top+j*sectionH;
  ctx.font="27px -apple-system, BlinkMacSystemFont, sans-serif";ctx.fillStyle="#f5dfb3";ctx.fillText(p===L?"LAND":"SEA",w/2,sectionTop+27);
  for(const [area,,col,row] of areaDefs[p]){
   const img=images.get(collageKey(p,area));if(!img)continue;
   const x=margin+col*(tileW+gap),y=sectionTop+47+row*(tileH+gap);
   ctx.fillStyle="#fff9eb";roundedPath(ctx,x,y,tileW,tileH,12);ctx.fill();
   const inset=5,dx=x+inset,dy=y+inset,dw=tileW-2*inset,dh=tileH-2*inset,scale=Math.max(dw/img.naturalWidth,dh/img.naturalHeight);
   ctx.save();roundedPath(ctx,dx,dy,dw,dh,8);ctx.clip();ctx.drawImage(img,dx+(dw-img.naturalWidth*scale)/2,dy+(dh-img.naturalHeight*scale)/2,img.naturalWidth*scale,img.naturalHeight*scale);ctx.restore();
  }
 }
 return canvas;
}
async function makeCollage(){
 if(collageBusy||collageDialog.hidden||!adventureAvailable||!room)return;
 const chosen=selectedCollageRows(),parks=collageParkList().filter(p=>chosen.some(g=>g.park===p));if(!chosen.length)return;
 const scope=adventureScope,token=++collageToken;collageBusy=true;msg("collageStatus","写真を集めています…");renderCollage();
 const active=()=>scope===adventureScope&&token===collageToken&&!collageDialog.hidden;
 try{
  const images=new Map(await Promise.all(chosen.map(async(g)=>{const src=await photoFor(g.row);if(!src)throw new Error("写真を取得できませんでした。通信状態を確認してね。");return [g.key,await collageLoadImage(src)];})));
  if(!active())return;msg("collageStatus","画像を作成中…");
  const canvas=drawCollageCanvas(parks,images);images.clear();
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("画像を作成できませんでした。")),"image/jpeg",.94));
  canvas.width=1;canvas.height=1;
  if(!active())return;
  releaseCollageImage();collageUrl=URL.createObjectURL(blob);
  const name="disney_together_"+(parks.length===2?"both":parks[0]===L?"land":"sea")+"_memories.jpg";
  if(typeof File!=="undefined")collageFile=new File([blob],name,{type:"image/jpeg"});
  $("collageImage").src=collageUrl;$("collageDownload").href=collageUrl;$("collageDownload").download=name;
  collagePage="preview";msg("collageStatus","");renderCollage();
  $("collagePreview").scrollIntoView({behavior:"smooth",block:"start"});
 }catch(e){if(active())msg("collageStatus",e.message||"画像を作成できませんでした。");}
 finally{if(active()){collageBusy=false;renderCollage();}}
}
function saveCollage(){
 if(collageDialog.hidden||!collageUrl||collagePage!=="preview")return;
 let canShare=false;try{canShare=!!collageFile&&typeof navigator.share==="function"&&typeof navigator.canShare==="function"&&navigator.canShare({files:[collageFile]});}catch{}
 if(canShare){
  // Invoke the system share sheet directly from a user tap (required by iOS).
  try{Promise.resolve(navigator.share({files:[collageFile]})).catch(e=>{if(e.name!=="AbortError"&&!collageDialog.hidden)msg("collageStatus","共有できませんでした。ダウンロード、または画像の長押しで保存してね。");});}
  catch(e){msg("collageStatus","共有できませんでした。ダウンロード、または画像の長押しで保存してね。");}
 }else $("collageDownload").click();
}
$("collageOpen").onclick=openCollage;$("collageClose").onclick=closeCollage;
$("collageLand").onclick=()=>setCollageMode(L);$("collageSea").onclick=()=>setCollageMode(S);$("collageBoth").onclick=()=>setCollageMode("both");
$("collageMake").onclick=makeCollage;$("collageSave").onclick=saveCollage;
$("collageBack").onclick=()=>{releaseCollageImage();collagePage="select";msg("collageStatus","");renderCollage();};
document.addEventListener("keydown",e=>{
 if(collageDialog.hidden)return;
 if(e.key==="Escape"){e.preventDefault();closeCollage();return;}
 if(e.key!=="Tab")return;
 const visible=[...collageDialog.querySelectorAll("button, a[href]")].filter(x=>!x.disabled&&!x.closest("[hidden]"));
 if(!visible.length)return;const first=visible[0],last=visible[visible.length-1];
 if(e.shiftKey&&(document.activeElement===first||!collageDialog.contains(document.activeElement))){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&(document.activeElement===last||!collageDialog.contains(document.activeElement))){e.preventDefault();first.focus();}
});

const adventureStyle=el("style");
adventureStyle.textContent=`
#birthdayPanel{position:relative;overflow:hidden;padding:20px 18px!important;color:#fff5e5!important;background:radial-gradient(ellipse at 50% -5%,#805578,#352c56 47%,#172946 100%)!important;border:1px solid #e2bf83!important;box-shadow:0 8px 25px #24304b24}
#birthdayPanel h2{color:#ffdf9d!important;margin:8px 0 6px;font-size:22px;text-align:center}
#birthdayPanel p{color:#fff0d9!important;text-align:center;margin:5px 0 12px;font-size:13px;line-height:1.6}
.birthday-stars{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.birthday-stars span{position:absolute;left:var(--x);top:var(--y);color:#ffdf96;font-size:var(--size);opacity:.65;animation:twinkle 2.8s var(--delay) infinite alternate}
@keyframes twinkle{from{opacity:.2;transform:scale(.7)}to{opacity:.85;transform:scale(1.1)}}
@media(prefers-reduced-motion:reduce){.birthday-stars span{animation:none}}
.bday-cake{font-size:42px;text-align:center;position:relative}
.birthday-inner{position:relative;z-index:1;text-align:center}
.birthday-preview-btn{background:#f7eddd!important;color:#614a54!important;font-size:11px!important;min-height:32px!important;padding:7px 10px!important}
#adventureTools{background:linear-gradient(155deg,#fffcf5,#fff)!important;border-color:#e7d9c3!important}
#adventureTools h2,#nextPanel h2,#albumPanel h2{font-size:18px;margin:0}
.adventure-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
.adventure-day-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0}
.adventure-day-actions button{background:#eee7d9!important;color:#30425c!important;padding:8px 11px!important;font-size:12px!important;min-height:34px!important}
.adventure-day-actions button.active{background:#273e68!important;color:#ffe6ad!important}
.adventure-day-actions input{flex:1;min-width:125px;width:auto;margin:0}
.adventure-form{padding:10px 0!important;margin:10px 0!important;border-top:1px solid #e9ddc8;border-bottom:1px solid #e9ddc8}
.adventure-form label{display:block;font-size:12px;margin:7px 0}
.adventure-form input,.adventure-form select,.adventure-form textarea,#nextArea,#albumDay{box-sizing:border-box;width:100%;min-height:42px;padding:9px!important;margin:4px 0 0;border:1px solid #d9d9d3;border-radius:10px;font:inherit;font-size:16px!important;background:#fff;color:#26354c}
.adventure-form textarea{height:72px;resize:vertical}
.adventure-form input[type=checkbox]{width:18px;min-height:18px;vertical-align:middle}
.adventure-form-buttons{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.adventure-form-buttons button{flex:1}
.adventure-grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.adventure-empty{font-size:12px;color:#727989;background:#f8f4eb;border-radius:10px;padding:13px;line-height:1.6}
.adventure-error{font-size:12px;color:#995437;line-height:1.6;margin:7px 0}
.adventure-status{font-size:11px;color:#6b7381;line-height:1.4}
.adventure-list{display:grid;gap:7px;margin-top:10px}
.adventure-row{display:grid;grid-template-columns:64px minmax(0,1fr);gap:10px;border:1px solid #e7dfcf;border-radius:13px;padding:10px;background:#fff;align-items:start}
.adventure-row.done{opacity:.73;background:#f5f7f1}
.time-chip{background:#24395c;color:#f9e5b0;border-radius:10px;text-align:center;padding:9px 4px;font-size:17px;font-weight:700;line-height:1.25}
.time-chip small{display:block;font-size:10px;color:#e9d9b8;margin-top:3px}
.adventure-row strong,.album-card strong{display:block;font-size:14px;overflow-wrap:anywhere;color:#263957}
.adventure-meta{display:block;font-size:11px;line-height:1.4;color:#667080;margin:4px 0;overflow-wrap:anywhere}
.adventure-note{font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0;color:#47536a;line-height:1.5}
.adventure-row-actions{display:flex;gap:6px;flex-wrap:wrap}
.adventure-row-actions button{padding:7px 10px!important;background:#f0ece3!important;color:#31435b!important;font-size:11px!important;min-height:36px!important}
.adventure-row-actions button.primary-action{background:#273d65!important;color:#fff!important}
.upcoming{padding:10px;background:#233b62;color:#fff!important;border:1px solid #c9a96e;border-radius:12px;margin:7px 0;font-size:13px;line-height:1.5}
.upcoming strong{color:#ffe6a4}
.next-group{border:1px solid #e0d9c8;border-radius:12px;padding:9px;margin:7px 0;background:#fffcf6}
.next-group-title{font-size:13px;font-weight:700;color:#40546c;margin-bottom:5px}
.next-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px solid #eee6d9}
.next-item div{min-width:0}
.next-item strong{font-size:12px;display:block;overflow-wrap:anywhere}
.next-item button{white-space:nowrap}
.album-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
.album-card{min-width:0;border:1px solid #e1d6bf;background:#fffefb;border-radius:12px;overflow:hidden;padding:7px;box-shadow:0 3px 8px #23334a0e}
.album-photo{display:block;width:100%;aspect-ratio:4 / 3;object-fit:cover;border-radius:7px;background:#f3eadb}
.album-photo-button{display:block;padding:0!important;min-height:0!important;width:100%;border:0!important;background:transparent!important}
.album-placeholder{display:grid;place-content:center;aspect-ratio:4 / 3;background:linear-gradient(135deg,#e9d8bd,#f6f0e2);border-radius:7px;color:#7d6a4f;font-size:24px}
.album-card .adventure-note{font-size:11px}
.album-card .adventure-row-actions{margin-top:7px}
.album-card .adventure-row-actions button{padding:6px 8px!important}
.adventure-lightbox{position:fixed;inset:0;z-index:4000;background:#101c32ed;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:15px;gap:14px;color:#fff}
.adventure-lightbox img{max-width:95vw;max-height:76vh;object-fit:contain}
#adventureTools [hidden],#albumPanel [hidden],#nextPanel [hidden],#birthdayPanel[hidden],#birthdayPreviewButton[hidden],.adventure-lightbox[hidden]{display:none!important}
`;
document.head.append(adventureStyle);
const birthdayPanel=el("section","panel");birthdayPanel.id="birthdayPanel";birthdayPanel.hidden=true;
birthdayPanel.innerHTML='<div class="birthday-stars" aria-hidden="true"></div><div class="birthday-inner"><div class="bday-cake">🎂</div><h2>Happy Birthday to Us!</h2><p>同じ誕生日に、ふたりで夢の国へ。<br>1月15日が、またひとつ大切な思い出になりますように。<br>♡ これからも、ふたりの魔法を一緒に。</p><button type="button" class="birthday-preview-btn" id="birthdayClose">閉じる</button></div>';
const birthdayStars=birthdayPanel.querySelector(".birthday-stars");
for(let i=0;i<20;i++){const star=el("span","","✦");star.style.setProperty("--x",((i*37+7)%98)+"%");star.style.setProperty("--y",((i*23+11)%96)+"%");star.style.setProperty("--size",(8+i%4*4)+"px");star.style.setProperty("--delay",(i%5*.3)+"s");birthdayStars.append(star);}
$("planner").prepend(birthdayPanel);
const nextPanel=el("section","panel");nextPanel.id="nextPanel";
nextPanel.innerHTML='<div class="adventure-heading"><h2>✨ 次に何する？</h2><button id="nextMap" class="map-clear" type="button">マップへ</button></div><div id="nextReservation"></div><label>今いるエリア（任意）<select id="nextArea"></select></label><p class="adventure-status">未達成のリストから候補を表示します。場所は手動で選択（GPS・待ち時間は未使用）。</p><div id="nextItems"></div>';
const adventurePanel=el("section","panel");adventurePanel.id="adventureTools";
adventurePanel.innerHTML='<div class="adventure-heading"><h2>⏰ ふたりのタイムスケジュール</h2><button id="planAdd" type="button" class="map-clear">＋ 予定</button></div><div class="adventure-day-actions"><button type="button" id="tripDay1">1/15 誕生日</button><button type="button" id="tripDay2">1/16</button><input type="date" id="planDay" aria-label="予定の日付"></div><p class="adventure-status">日本時間。予約・パスの取得は公式アプリで行って、時間をここに登録しよう。</p><form id="planForm" class="adventure-form" hidden><label>予定名<input id="planTitle" maxlength="100" required placeholder="例：ソアリンのDPA"></label><div class="adventure-grid2"><label>日付<input id="planDate" type="date" required></label><label>パーク<select id="planPark"><option>ランド</option><option>シー</option></select></label><label>開始時間<input id="planStart" type="time" required></label><label>終了時間（任意）<input id="planEnd" type="time"></label></div><label>種類<select id="planCategory"><option>DPA</option><option>プライオリティパス</option><option>レストラン予約</option><option>ショー・パレード</option><option>集合・休憩</option><option>その他</option></select></label><label>メモ<textarea id="planNote" maxlength="1500" placeholder="集合場所、予約内容など"></textarea></label><div class="adventure-form-buttons"><button type="submit">予定を保存</button><button type="button" class="map-clear" id="planCancel">キャンセル</button></div></form><p id="planMessage" class="adventure-error" role="status"></p><div id="planList" class="adventure-list"></div>';
const listSection=$("itemsList").closest("section");listSection.before(adventurePanel,nextPanel);
const albumPanel=el("section","panel");albumPanel.id="albumPanel";
albumPanel.innerHTML='<div class="adventure-heading"><h2>📷 ふたりの思い出アルバム</h2><button type="button" id="memoryAdd" class="map-clear">＋ 思い出</button></div><label>日付で絞り込み<select id="albumDay"><option value="">すべての思い出</option><option value="2027-01-15">1/15 誕生日</option><option value="2027-01-16">1/16</option></select></label><form id="memoryForm" class="adventure-form" hidden><label>タイトル<input id="memoryTitle" maxlength="100" required placeholder="例：初めて一緒にソアリン！"></label><div class="adventure-grid2"><label>日付<input id="memoryDate" type="date" required></label><label>パーク<select id="memoryPark"><option>ランド</option><option>シー</option></select></label></div><label>写真を飾るエリア（任意）<select id="memoryArea"></select></label><p class="adventure-status">選んだエリアに写真と思い出が表示されます。</p><label>達成した項目（任意）<select id="memoryLinked"></select></label><label>思い出メモ<textarea id="memoryNote" maxlength="1500" placeholder="ふたりの感想を残そう♡"></textarea></label><label>写真（任意・1枚）<input id="memoryPhoto" type="file" accept="image/*"></label><label id="removePhotoLabel" hidden><input id="removePhoto" type="checkbox"> 保存済み写真を削除</label><p class="adventure-status">写真は共有ルームに圧縮して保存します。原本はiPhoneの写真アプリに残してね。</p><div class="adventure-form-buttons"><button type="submit">思い出を保存</button><button type="button" id="memoryCancel" class="map-clear">キャンセル</button></div></form><p id="memoryMessage" class="adventure-error" role="status"></p><div id="memoryGrid" class="album-grid"></div><button id="moreMemories" type="button" class="map-clear" hidden>もっと見る</button><p class="adventure-status">共有ルーム内でのみ閲覧できるように保存します。新しい予定・思い出は約15秒ごとに自動更新。</p>';
const birthdayBtn=el("button","birthday-preview-btn","🎂 誕生日演出を試す");birthdayBtn.id="birthdayPreviewButton";birthdayBtn.type="button";
mapPanel.after(albumPanel,birthdayBtn);
const lightbox=el("div","adventure-lightbox");lightbox.hidden=true;lightbox.innerHTML='<img id="adventureFullPhoto" alt="思い出の写真"><button type="button" id="adventureClosePhoto">閉じる</button>';document.body.append(lightbox);
function closePhoto(){lightbox.hidden=true;$("adventureFullPhoto").removeAttribute("src");}
$("adventureClosePhoto").onclick=closePhoto;lightbox.onclick=e=>{if(e.target===lightbox)closePhoto();};
function renderBirthday(){
 const isBirthday=japanNow().date.slice(5)==="01-15";
 birthdayPanel.hidden=!((isBirthday&&!birthdayDismissed)||birthdayPreview);
 $("birthdayClose").textContent=birthdayPreview?"プレビューを閉じる":"閉じる";
 birthdayBtn.hidden=isBirthday&&!birthdayDismissed;
}
$("birthdayClose").onclick=()=>{birthdayPreview=false;birthdayDismissed=true;renderBirthday();};
birthdayBtn.onclick=()=>{showDesignView("home",false);birthdayPreview=true;renderBirthday();birthdayPanel.scrollIntoView({behavior:"smooth",block:"start"});};
function hasMatchTime(d,t){return new Date(d+"T"+timeText(t)+":00+09:00").getTime();}
function sortedPlans(rows,day){return rows.filter(x=>x.kind==="plan"&&x.entry_date===day).sort((a,b)=>timeText(a.start_time).localeCompare(timeText(b.start_time))||String(a.title).localeCompare(String(b.title)));}
function nextAppointment(rows,day,p,now=Date.now()){
 return sortedPlans(rows,day).filter(x=>!x.done&&x.park===p&&(hasMatchTime(x.entry_date,x.start_time)>=now||(x.end_time&&hasMatchTime(x.entry_date,x.end_time)>now)))[0]||null;
}
function makeNextGroups(source,p,area){
 const groups=new Map();
 source.filter(x=>!x.done&&effectivePark(x)===p&&(x.type!==R||!rideStatus(x).closed)).sort((a,b)=>Number(!!b.priority)-Number(!!a.priority)).forEach(x=>{
  const locs=itemLocations(x),a=[...new Set(locs.filter(l=>!l.closed).map(l=>l.area))];if(locs.length&&!a.length)return;if(!a.length)a.push("場所未登録");
  for(const k of a){if(area&&k!==area)continue;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);}
 });
 return groups;
}
function button(text,onClick,cls="map-clear"){const b=el("button",cls,text);b.type="button";b.onclick=onClick;return b;}
function empty(container,message){container.append(el("div","adventure-empty",message));}
function renderNext(){
 const box=$("nextItems"),reservation=$("nextReservation");box.replaceChildren();reservation.replaceChildren();
 if(nextPark!==park){
  nextPark=park;nextArea="";const selector=$("nextArea");selector.replaceChildren();
  const first=el("option","","すべてのエリア");first.value="";selector.append(first);
  for(const [name] of areaDefs[park]){const opt=el("option","",name);opt.value=name;selector.append(opt);}selector.value="";
 }
 const arrival=nextAppointment(adventureRows,visitDay,park);
 if(arrival){
  const box=el("div","upcoming");const remaining=Math.ceil((hasMatchTime(arrival.entry_date,arrival.start_time)-Date.now())/60000);
  box.append(el("strong","",remaining<=0?"予約・パスの時間帯です":remaining<=60?"まもなく予約の時間！":"次の時間指定の予定"),el("div","",prettyDate(arrival.entry_date)+" "+timeText(arrival.start_time)+" · "+arrival.title));
  reservation.append(box);
 }
 const groups=makeNextGroups(items,park,nextArea);
 if(!groups.size){empty(box,"このエリアの未達成項目はありません。別のエリアも見てみてね。");return;}
 const ordered=[...groups].sort((a,b)=>Number(b[1].some(x=>x.priority))-Number(a[1].some(x=>x.priority))||b[1].length-a[1].length);
 for(const [area,rows] of ordered){
  const group=el("div","next-group");group.append(el("div","next-group-title",area+" · "+rows.length+"件"));
  rows.forEach(x=>{
   const row=el("div","next-item"),label=el("div");label.append(el("strong","",(x.priority?"⭐ ":"")+icon(x.type)+" "+x.name));
   const locs=itemLocations(x).filter(l=>l.area===area&&!l.closed);if(x.type===F&&locs.length)label.append(el("small","adventure-meta",locs.map(l=>l.store||l.label).join(" ／ ")));
   const action=button("地図",()=>focusItem(x),"map-jump");row.append(label,action);group.append(row);
  });box.append(group);
 }
}
$("nextArea").onchange=()=>{nextArea=$("nextArea").value;renderNext();};$("nextMap").onclick=()=>{setMapMode("plan");showDesignView("map",false);mapPanel.scrollIntoView({behavior:"smooth",block:"start"});};
function setAdventureDay(d){if(!d)return;adventureDay=d;$("planDay").value=d;for(let i=0;i<2;i++)$("tripDay"+(i+1)).classList.toggle("active",d===TRIP_DAYS[i]);renderPlan();renderNext();}
$("tripDay1").onclick=()=>setAdventureDay(TRIP_DAYS[0]);$("tripDay2").onclick=()=>setAdventureDay(TRIP_DAYS[1]);$("planDay").onchange=()=>setAdventureDay($("planDay").value);
function openPlan(row){
 if(!adventureAvailable)return;
 planEdit=row?.id||null;$("planTitle").value=row?.title||"";$("planDate").value=row?.entry_date||adventureDay;$("planPark").value=row?.park||park;$("planStart").value=timeText(row?.start_time);$("planEnd").value=timeText(row?.end_time);$("planCategory").value=row?.category||"DPA";$("planNote").value=row?.note||"";$("planForm").hidden=false;$("planMessage").textContent="";
}
$("planAdd").onclick=()=>openPlan(null);$("planCancel").onclick=()=>{$("planForm").hidden=true;planEdit=null;};
function showEditAvailability(){
 $("planAdd").disabled=!adventureAvailable;$("memoryAdd").disabled=!adventureAvailable;
 
}
function renderPlan(){
 const target=$("planList");target.replaceChildren();showEditAvailability();
 if(!adventureAvailable){empty(target,adventureError||"共有予定を読み込み中…");return;}
 const rows=sortedPlans(adventureRows,adventureDay);
 if(!rows.length){empty(target,"この日の予定はまだないよ。「＋予定」で追加しよう。");return;}
 rows.forEach(x=>{
  const row=el("div","adventure-row"+(x.done?" done":"")),clock=el("div","time-chip",timeText(x.start_time));if(x.end_time)clock.append(el("small","","〜 "+timeText(x.end_time)));
  const detail=el("div");detail.append(el("strong","",(x.done?"✓ ":"")+x.title),el("span","adventure-meta",x.park+" ・ "+x.category));
  if(x.note)detail.append(el("p","adventure-note",x.note));
  const buttons=el("div","adventure-row-actions");buttons.append(button(x.done?"チェック解除":"✓ 完了",()=>changeEntry(x,{done:!x.done},"planMessage"),"primary-action"),button("編集",()=>openPlan(x)),button("削除",()=>removeEntry(x,"planMessage")));detail.append(buttons);row.append(clock,detail);target.append(row);
 });
}
function linkedOptions(current){
 const select=$("memoryLinked");select.replaceChildren();const blank=el("option","","選択しない");blank.value="";select.append(blank);
 const titles=[...new Set(items.filter(x=>x.done).map(x=>x.name).filter(x=>x.length<=120))];if(current&&!titles.includes(current))titles.push(current);
 for(const title of titles){const option=el("option","",title);option.value=title;select.append(option);}select.value=current||"";
}
function openMemory(row=null,item=null,location=null){
 if(!adventureAvailable){designToast("共有アルバムを読み込めません。");return;}
 showDesignView("album",false);
 memoryReturn=location;memoryEdit=row?.id||null;$("memoryTitle").value=row?.title||item?.name||(location?location.area+"の思い出":"");$("memoryDate").value=row?.entry_date||(TRIP_DAYS.includes(japanNow().date)?japanNow().date:adventureDay);$("memoryPark").value=row?.park||location?.park||(item?effectivePark(item):park);
 const itemAreas=item?[...new Set(itemLocations(item).map(l=>l.area))]:[];
 setMemoryAreas($("memoryPark").value,row?memoryArea(row):location?.area||(itemAreas.length===1?itemAreas[0]:""));
 linkedOptions(row?.linked_item||item?.name||"");$("memoryNote").value=row?.note||"";$("memoryPhoto").value="";$("removePhoto").checked=false;$("removePhotoLabel").hidden=!row?.has_photo;$("memoryMessage").textContent="";$("memoryForm").hidden=false;albumPanel.scrollIntoView({behavior:"smooth",block:"start"});
}
$("memoryAdd").onclick=()=>openMemory();$("memoryCancel").onclick=()=>{const back=memoryReturn;memoryReturn=null;$("memoryForm").hidden=true;memoryEdit=null;$("memoryPhoto").value="";if(back)returnFromMapMemory(back.park,back.area);};
$("memoryPark").onchange=()=>setMemoryAreas($("memoryPark").value);
$("albumDay").onchange=()=>{albumDay=$("albumDay").value;albumLimit=8;renderAlbum();};
$("moreMemories").onclick=()=>{albumLimit+=8;renderAlbum();};
async function compressPhoto(file){
 if(!file||!file.size)throw new Error("写真が選択されていません。");
 if(file.size>25*1024*1024)throw new Error("25MB以下の画像を選んでね。");
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error("この写真を読み込めません。JPEGまたはPNGを選んでね。"));img.src=url;});
  if(!img.naturalWidth||!img.naturalHeight)throw new Error("写真のサイズが取得できません。");
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");if(!ctx)throw new Error("写真を圧縮できません。");
  for(const size of [1200,1000,800,640,480]){
   const scale=Math.min(1,size/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   for(const quality of [.82,.68,.52]){const result=canvas.toDataURL("image/jpeg",quality);if(result.startsWith("data:image/jpeg;base64,")&&result.length<=480000)return result;}
  }
  throw new Error("写真を圧縮しきれませんでした。別の写真を選んでね。");
 }finally{URL.revokeObjectURL(url);}
}
function photoFor(row){
 const key=row.id+":"+row.updated_at;if(photos.has(key))return photos.get(key);
 const rid=room?.id,scope=adventureScope;
 const promise=(async()=>{const{data,error}=await sb.from(ADVENTURE_TABLE).select("photo_data").eq("id",row.id).eq("room_id",rid).maybeSingle();if(error||scope!==adventureScope||!data?.photo_data?.startsWith("data:image/jpeg;base64,"))return null;return data.photo_data;})().catch(()=>null);
 photos.set(key,promise);promise.then(value=>{if(!value&&photos.get(key)===promise)photos.delete(key);});return promise;
}
function memoryCard(x,edit,remove,compact=false,isCover=false){
 const card=el("div","album-card"+(compact?" map-memory-card":""));
 if(x.has_photo){
  const holder=el("div","album-placeholder","📷");
  card.append(holder);const scope=adventureScope;
  photoFor(x).then(src=>{
   if(scope!==adventureScope||!holder.isConnected)return;
   if(!src){holder.textContent="写真を取得できません";return;}
   const img=el("img","album-photo");img.alt=x.title;img.src=src;img.loading="lazy";
   const b=button("",()=>{$("adventureFullPhoto").src=src;lightbox.hidden=false;},"album-photo-button");b.setAttribute("aria-label",x.title+"の写真を拡大");b.append(img);holder.replaceWith(b);
  });
 }else card.append(el("div","album-placeholder","♡"));
 card.append(el("strong","",x.title),el("span","adventure-meta",prettyDate(x.entry_date)+(compact?"":" ・ "+x.park)));
 if(compact&&x.has_photo){
  const fixed=isCover&&!!x.done;
  const choose=button(fixed?"✓ マップに表示中":isCover?"この写真を固定":"この写真を飾る",()=>selectMapCover(x),"map-cover-select");
  choose.setAttribute("aria-pressed",String(fixed));choose.disabled=coverBusy||fixed;card.append(choose);
 }
 const details=compact?el("details","memory-card-details"):card;
 if(compact){details.append(el("summary","","詳細・編集"));card.append(details);}
 const area=memoryArea(x);if(area&&!compact)details.append(el("span","adventure-meta","📍 "+area));
 if(x.linked_item)details.append(el("span","adventure-meta","✓ "+x.linked_item));
 if(x.note)details.append(el("p","adventure-note",x.note));
 const btns=el("div","adventure-row-actions");btns.append(button("編集",edit),button("削除",remove));details.append(btns);return card;
}
function renderAlbum(){
 const grid=$("memoryGrid");grid.replaceChildren();$("moreMemories").hidden=true;
 if(!adventureAvailable){empty(grid,adventureError||"共有アルバムを読み込み中…");return;}
 const rows=adventureRows.filter(x=>x.kind==="memory"&&(!albumDay||x.entry_date===albumDay)).sort((a,b)=>b.entry_date.localeCompare(a.entry_date)||String(b.created_at).localeCompare(String(a.created_at)));
 if(!rows.length){empty(grid,"まだ写真や思い出はありません。ふたりの記録を残そう♡");return;}
 for(const x of rows.slice(0,albumLimit))grid.append(memoryCard(x,()=>openMemory(x),()=>removeEntry(x,"memoryMessage")));
 $("moreMemories").hidden=rows.length<=albumLimit;
}
async function writeEntry(kind,id,payload,messageId){
 if(!room||!user||!adventureAvailable)throw new Error("共有ルームに接続してね。");
 const rid=room.id,scope=adventureScope;
 const row={...payload,updated_at:new Date().toISOString()};
 const request=id?sb.from(ADVENTURE_TABLE).update(row).eq("id",id).eq("room_id",rid).eq("kind",kind):sb.from(ADVENTURE_TABLE).insert({...row,kind,room_id:rid,created_by:user.id});
 const {error}=await request;if(error)throw error;
 if(scope!==adventureScope||room?.id!==rid)return false;
 msg(messageId,"保存しました♡");await loadAdventure();return scope===adventureScope;
}
async function changeEntry(entry,payload,where){try{await writeEntry(entry.kind,entry.id,payload,where);}catch(e){msg(where,e.message);}}
async function removeEntry(entry,where){
 if(!room||!confirm("この"+(entry.kind==="memory"?"思い出":"予定")+"を2人の共有リストから削除しますか？"))return;
 const scope=adventureScope;try{const{error}=await sb.from(ADVENTURE_TABLE).delete().eq("id",entry.id).eq("room_id",room.id);if(error)throw error;if(scope!==adventureScope)return;msg(where,"削除しました。");await loadAdventure();}catch(e){if(scope===adventureScope)msg(where,e.message);}
}
$("planForm").onsubmit=async e=>{
 e.preventDefault();const type="plan",id=planEdit,start=$("planStart").value,end=$("planEnd").value,date=$("planDate").value,title=$("planTitle").value.trim(),submit=$("planForm").querySelector('[type="submit"]');
 if(!title||!date||!start){msg("planMessage","予定名・日付・開始時間を入れてね。");return;}if(end&&end<=start){msg("planMessage","終了時間は開始時間より後にしてね。");return;}
 submit.disabled=true;const scope=adventureScope;
 try{if(await writeEntry(type,id,{title,entry_date:date,start_time:start,end_time:end||null,category:$("planCategory").value,park:$("planPark").value,note:$("planNote").value}, "planMessage")){$("planForm").hidden=true;planEdit=null;setAdventureDay(date);}}catch(e){if(scope===adventureScope)msg("planMessage",e.message);}finally{submit.disabled=false;}
};
$("memoryForm").onsubmit=async e=>{
 e.preventDefault();const id=memoryEdit,scope=adventureScope,title=$("memoryTitle").value.trim(),date=$("memoryDate").value,submit=$("memoryForm").querySelector('[type="submit"]');if(!title||!date){msg("memoryMessage","タイトルと日付を入れてね。");return;}
 const back=memoryReturn,area=$("memoryArea").value;
 const payload={title,entry_date:date,park:$("memoryPark").value,category:memoryCategory($("memoryPark").value,$("memoryArea").value),note:$("memoryNote").value,linked_item:$("memoryLinked").value};const file=$("memoryPhoto").files?.[0];
 const previous=adventureRows.find(r=>r.id===id&&r.kind==="memory");if(previous?.done&&(previous.park!==payload.park||previous.category!==payload.category||($("removePhoto").checked&&!file)))payload.done=false;
 submit.disabled=true;msg("memoryMessage",file?"写真を圧縮して保存中…":"保存中…");
 try{if(file)payload.photo_data=await compressPhoto(file);else if($("removePhoto").checked||!id)payload.photo_data=null;if(scope!==adventureScope)return;
 if(await writeEntry("memory",id,payload,"memoryMessage")){$("memoryForm").hidden=true;memoryEdit=null;memoryReturn=null;$("memoryPhoto").value="";albumDay="";$("albumDay").value="";albumLimit=8;renderAlbum();if(back)returnFromMapMemory(payload.park,area||back.area);}
 }catch(e){if(scope===adventureScope)msg("memoryMessage",e.message);}finally{submit.disabled=false;}
};
function clearAdventure(){
 closeCollage();coverBusy=false;adventureScope++;adventureSeq++;adventureBusy=false;adventureRows=[];adventureAvailable=false;adventureError="";photos.clear();planEdit=null;memoryEdit=null;memoryReturn=null;mapMemoryLimit=6;mapMode="plan";albumLimit=8;albumDay="";$("albumDay").value="";$("planForm").hidden=true;$("memoryForm").hidden=true;$("memoryPhoto").value="";msg("planMessage","");msg("memoryMessage","");closePhoto();birthdayPreview=false;renderExtra();
}
function renderExtra(){renderBirthday();renderPlan();renderNext();renderAlbum();renderMap();refreshCollageAfterSync();}
async function loadAdventure(){
 if(!room||!user)return;
 const rid=room.id,scope=adventureScope,seq=++adventureSeq;
 adventureBusy=true;
 try{
  const{data,error}=await sb.from(ADVENTURE_TABLE).select(META).eq("room_id",rid).order("entry_date",{ascending:true}).order("created_at",{ascending:true}).limit(500);
  if(scope!==adventureScope||seq!==adventureSeq||room?.id!==rid)return;
  if(error)throw error;
  const next=data||[],changed=!adventureAvailable||JSON.stringify(next)!==JSON.stringify(adventureRows);
  adventureRows=next;adventureAvailable=true;adventureError="";
  const active=new Set(next.filter(x=>x.has_photo).map(x=>x.id+":"+x.updated_at));for(const key of photos.keys())if(!active.has(key))photos.delete(key);
  if(changed)renderExtra();else{renderBirthday();renderNext();}updateDesignHome();
 }catch(e){if(scope===adventureScope&&seq===adventureSeq){adventureAvailable=false;adventureError="追加機能を読み込めません。SupabaseでVer.4のSQLを実行済みか確認してね。 ("+String(e.message||e)+")";adventureRows=[];photos.clear();closePhoto();renderExtra();updateDesignHome();}}finally{if(scope===adventureScope&&seq===adventureSeq)adventureBusy=false;}
}
setAdventureDay(adventureDay);renderExtra();

// Visual layer only: all data, authentication and reservation logic remains in v4.
const designCSS=el("style");
designCSS.textContent=`
:root{--magic-ink:#23304b;--magic-muted:#697386;--magic-navy:#192947;--magic-plum:#533457;--magic-rose:#a44b69;--magic-gold:#d0a565;--magic-paper:#fffdf8;--magic-line:#e9dfd0;--magic-shadow:0 7px 22px rgba(47,34,65,.06)}
*{box-sizing:border-box}
html{background:#f7f3ed;scroll-behavior:auto}
body{margin:0!important;max-width:none!important;background:radial-gradient(ellipse at 100% 15%,#f5e5e4 0,transparent 32%),radial-gradient(ellipse at 0% 45%,#e9edf5 0,transparent 42%),#f8f5f0!important;color:var(--magic-ink)!important;font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Yu Gothic",Meiryo,sans-serif!important;font-size:15px!important;line-height:1.6!important;padding:0!important;min-height:100vh;-webkit-text-size-adjust:100%}
[hidden]{display:none!important}
body:has(#planner:not([hidden])){padding-bottom:calc(78px + env(safe-area-inset-bottom,0px))!important}
main{width:min(760px,100%)!important;max-width:none!important;margin:0 auto!important;padding:0 14px 20px!important}
header.hero.magic-hero{position:relative;isolation:isolate;overflow:hidden;text-align:left!important;padding:25px 24px 34px!important;margin:0 auto 14px!important;max-width:760px;border-radius:0 0 30px 30px!important;min-height:206px;background:radial-gradient(ellipse at 84% 20%,#ad789a55,transparent 42%),radial-gradient(ellipse at 72% 93%,#d2918c55,transparent 38%),linear-gradient(128deg,#152847 0%,#263557 47%,#5a345d 100%)!important;color:#fff9f0!important;box-shadow:0 10px 32px #2d274830!important}
.magic-hero:before{content:"";position:absolute;z-index:-1;inset:10px;border:1px solid #f4d4a04f;border-radius:0 0 23px 23px;pointer-events:none}
.magic-hero:after{content:"";position:absolute;z-index:-2;inset:0;background:radial-gradient(ellipse at 75% 90%,#fbc4a92b,transparent 30%);pointer-events:none}
.magic-hero .magic-brand{position:relative;z-index:3;max-width:75%;padding:14px 0 3px}
.magic-hero .hero-title{font-family:Georgia,"Times New Roman",serif!important;font-size:clamp(30px,8vw,48px)!important;line-height:1.03!important;letter-spacing:-.6px!important;font-weight:400!important;color:#ffedc8!important;text-shadow:0 2px 14px #c894595e;margin:0!important}
.magic-hero .hero-title span{display:block;color:#fff7ed!important;font-style:italic;letter-spacing:.3px;font-weight:400;margin-top:1px}
.magic-hero .magic-subtitle{font-size:11px!important;color:#f4e6d6!important;line-height:1.7!important;margin:14px 0 0!important;letter-spacing:.05em}
.magic-hero .magic-trip{display:inline-flex;align-items:center;gap:5px;margin-top:16px;color:#ffe0a1;background:#171c394d;border:1px solid #e8c8936b;padding:4px 10px;border-radius:40px;font-size:11px;font-weight:650;line-height:1.5}
.magic-sky{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}
.magic-star{position:absolute;left:var(--left);top:var(--top);color:#ffe6b0;font-size:var(--star-size);line-height:1;opacity:var(--alpha);text-shadow:0 0 10px #ffe193bd;animation:magic-wake 1.4s var(--delay) both,magic-glimmer 3.1s calc(1.4s + var(--delay)) 2 alternate}
@keyframes magic-glimmer{from{opacity:var(--alpha)}to{opacity:.92}}
@keyframes magic-wake{0%{opacity:0;transform:scale(.3)}55%{opacity:.95;transform:scale(1.18)}100%{opacity:var(--alpha);transform:scale(1)}}
.magic-shoot{position:absolute;left:55%;top:13%;height:1px;width:88px;background:linear-gradient(90deg,transparent,#fff1cf);transform:rotate(-28deg);opacity:.75;filter:drop-shadow(0 0 3px #ffdfa0);transform-origin:right center;animation:shoot-in 1.15s .2s both}
@keyframes shoot-in{0%{opacity:0;transform:translate(-35px,22px) rotate(-28deg) scaleX(.2)}55%{opacity:.9}100%{opacity:.55;transform:translate(0,0) rotate(-28deg) scaleX(1)}}
.magic-moon{position:absolute;top:19px;right:43px;width:49px;height:49px;border-radius:50%;box-shadow:-9px 5px 0 0 #edce8e75;transform:rotate(-28deg);opacity:.65}
.magic-palace{position:absolute;right:17px;bottom:19px;width:142px;height:134px;z-index:1;filter:drop-shadow(0 0 13px #ffdb9d57);opacity:.95}
.palace-base{position:absolute;bottom:0;left:2px;right:2px;height:45px;border-radius:4px 4px 0 0;background:linear-gradient(145deg,#dab386,#996c80);border:1px solid #f3d7a58c}
.palace-base:after{content:"";position:absolute;bottom:0;left:calc(50% - 11px);width:22px;height:28px;border-radius:15px 15px 0 0;background:#253049;box-shadow:inset 0 0 9px #eca87654}
.palace-tower{position:absolute;bottom:22px;width:32px;height:70px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#d4a982,#a17687);border:1px solid #f3d7a58c}
.palace-tower:before{content:"";position:absolute;top:-23px;left:-5px;width:40px;height:27px;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(120deg,#edc997,#b78a8e)}
.palace-tower:after{content:"";position:absolute;left:12px;top:17px;width:7px;height:14px;border-radius:8px 8px 1px 1px;background:#fff0b2;box-shadow:0 0 8px #f9db9dba}
.palace-left{left:10px;height:66px;bottom:15px}
.palace-right{right:10px;height:72px;bottom:17px}
.palace-center{left:50px;width:42px;height:85px;bottom:25px}
.palace-center:before{width:50px;left:-5px;height:29px;top:-26px;background:linear-gradient(120deg,#eac8a4,#b78a8e)}
.palace-center:after{left:17px}
.palace-spire{position:absolute;bottom:134px;left:69px;width:3px;height:10px;background:#eacf9c;border-radius:2px}
.magic-hero.magic-compact{min-height:80px!important;padding:12px 21px 15px!important;border-radius:0 0 20px 20px!important;margin-bottom:9px!important;box-shadow:0 5px 16px #2d274820!important}
.magic-compact .magic-brand{padding:0;max-width:90%}
.magic-compact .hero-title{font-size:26px!important;line-height:1.1!important}
.magic-compact .hero-title span{display:inline;margin-left:5px;font-size:23px}
.magic-compact .magic-trip{margin-top:2px;font-size:10px;padding:2px 7px}
.magic-compact .magic-subtitle,.magic-compact .magic-palace,.magic-compact .magic-moon,.magic-compact .magic-shoot{display:none}
.panel,section.panel{background:var(--magic-paper)!important;border:1px solid var(--magic-line)!important;border-radius:17px!important;padding:16px!important;margin:11px 0!important;box-shadow:var(--magic-shadow)!important;color:var(--magic-ink)!important;min-width:0;overflow-wrap:anywhere}
h1,h2,h3{font-weight:700!important}
.panel h2{font-size:17px!important;line-height:1.4!important;letter-spacing:.005em!important;color:var(--magic-ink)!important;margin:0 0 11px!important}
.panel h3{font-size:14px!important;color:#455069!important}
.muted,.small,.item-meta,.adventure-status,.map-sub,.map-note,.adventure-meta,.sync-state{color:var(--magic-muted)!important}
.muted,.map-note,.map-sub,.adventure-status,.item-meta{line-height:1.6!important}
input:not([type=checkbox]),select,textarea{font-size:16px!important;min-height:44px!important;border:1px solid #e1d9d0!important;border-radius:11px!important;color:var(--magic-ink)!important;background:#fff!important;padding:10px 12px!important;max-width:100%!important}
input:focus,textarea:focus,select:focus{outline:2px solid #d2a568!important;outline-offset:1px!important}
input[type=checkbox]{accent-color:#945066;width:21px!important;height:21px!important;min-height:21px!important;margin:3px 0!important}
button{font:inherit!important;font-weight:700!important;cursor:pointer;touch-action:manipulation;border-radius:11px!important;min-height:43px!important;line-height:1.3!important;color:#fff8ed!important;background:linear-gradient(130deg,#35486d,#253957)!important;border:1px solid transparent!important;padding:10px 13px!important}
button:focus-visible{outline:3px solid #c18a47!important;outline-offset:2px!important}
button:disabled{opacity:.55!important;cursor:default}
button.secondary,.small-btn,.text-button,.map-clear,.map-jump,.birthday-preview-btn{background:#f1ebe1!important;color:#35415c!important;border:1px solid #e3d9c7!important}
button.secondary:hover,.small-btn:hover,.map-clear:hover,.map-jump:hover{background:#eee1ce!important}
#authPanel{margin-top:20px!important;padding:20px!important}
#authPanel h2{font-size:20px!important}
#authPanel label{font-size:12px!important;font-weight:700!important}
#appPanel{padding:0!important;margin:0!important;min-width:0}
#planner{padding:0!important;margin:0!important;min-width:0}
.magic-account{border:1px solid #e7d9c8;background:#fffdf8;border-radius:13px;margin:8px 0 14px;box-shadow:var(--magic-shadow)}
.magic-account>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;min-height:44px;padding:10px 12px;list-style:none;font-size:12px;font-weight:750;color:var(--magic-ink)}
.magic-account>summary::-webkit-details-marker{display:none}
.magic-account-status{font-size:10px;color:#587261;font-weight:700;white-space:nowrap}
.magic-account>summary:after{content:"›";font-size:20px;color:#87734f;margin-left:auto;line-height:1;transition:transform .15s}
.magic-account[open]>summary:after{transform:rotate(90deg)}
.magic-account .panel{margin:5px 8px 9px!important;box-shadow:none!important;padding:12px!important;border-radius:11px!important}
.magic-account #userLabel{font-size:12px;font-weight:650;overflow-wrap:anywhere}
.magic-account .room-info{flex-wrap:wrap!important}
.magic-account .room-info strong{font-size:17px!important;letter-spacing:1px!important}
.magic-account button{min-height:40px!important;font-size:12px!important}
.park-tabs{margin:10px 0 13px!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:4px!important;padding:4px!important;background:#eee5db!important;border:1px solid #e5dacc!important;border-radius:14px!important}
.park-tab{background:transparent!important;color:#6a6170!important;border:1px solid transparent!important;box-shadow:none!important;min-height:41px!important;border-radius:10px!important}
.park-tab.active{color:#fff3d8!important;background:linear-gradient(115deg,#293d62,#5c3e63)!important;border:1px solid #ab8e6e!important;box-shadow:0 3px 7px #54445e22!important}
.magic-home{padding:2px 0 2px}
.magic-home-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:7px 2px 10px}
.magic-home-head h2{font-size:19px;margin:0}
.magic-home-head span{font-size:11px;color:var(--magic-muted)}
.magic-shortcuts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.magic-shortcut{position:relative;text-align:left;display:grid!important;grid-template-columns:37px minmax(0,1fr);align-items:center;gap:8px;min-height:76px!important;padding:11px 10px!important;color:#334262!important;background:#fffdf8!important;border:1px solid #e9ddcd!important;box-shadow:0 4px 11px #3526400a!important;border-radius:14px!important}
.magic-shortcut:active{background:#f4ecdf!important;transform:scale(.985)}
.magic-short-icon{display:grid;place-content:center;border-radius:12px;width:37px;height:40px;font-size:22px;font-weight:400;color:#6e516c;background:#f5e4e8}
.magic-shortcut:nth-child(2) .magic-short-icon{background:#e3eaf6;color:#465c85}
.magic-shortcut:nth-child(3) .magic-short-icon{background:#f5ead5;color:#8b6b3b}
.magic-shortcut:nth-child(4) .magic-short-icon{background:#ece3ef;color:#795a80}
.magic-shortcut strong{font-size:13px;display:block;line-height:1.3;color:#35425e;white-space:normal}
.magic-shortcut small{font-size:11px;display:block;line-height:1.3;color:#778195;margin-top:4px;font-weight:550;overflow-wrap:anywhere}
.progress-panel{background:linear-gradient(155deg,#263859,#3a3c62 65%,#654663)!important;color:#fff5e7!important;border:1px solid #bc9d753e!important;box-shadow:0 7px 20px #31274920!important}
.progress-panel h2{color:#fff1cf!important;font-weight:550!important;font-family:Georgia,serif!important;font-size:20px!important;margin-bottom:3px!important}
.progress-panel #progressPercent{font-size:26px!important;color:#ffe0a0!important;line-height:1.05!important;font-variant-numeric:tabular-nums}
.progress-panel #progressText,.progress-panel .muted,.progress-panel .small{color:#eadccf!important}
.progress-track{background:#ffffff29!important;height:9px!important;border-radius:99px!important}
#progressBar{background:linear-gradient(90deg,#ca9b69,#efcf93,#fff0b1)!important;border-radius:99px!important;box-shadow:0 0 9px #ead3a154;transition:width .28s ease!important}
.stats{gap:5px!important;margin-top:13px!important}
.stats>div{background:#ffffff13!important;color:#f4e6d3!important;border:1px solid #ffffff16!important;border-radius:10px!important;padding:9px 3px!important;min-width:0!important;box-shadow:none!important}
.stats b{font-size:20px!important;color:#ffe1aa!important}
.stats span{color:#f7e7d6!important;font-size:10px!important}
.section-heading h2,.adventure-heading h2,.map-top h2{margin:0!important;font-size:17px!important}
.section-heading,.adventure-heading,.map-top{gap:9px!important;align-items:center!important;min-height:42px!important}
#showAddBtn,#planAdd,#memoryAdd{background:linear-gradient(125deg,#914c69,#b5748a)!important;border:none!important;color:#fff!important;min-height:38px!important;padding:9px 11px!important;white-space:nowrap!important}
.filters{display:flex!important;overflow-x:auto!important;scrollbar-width:none;gap:5px!important;padding:2px 0 5px!important}
.filters::-webkit-scrollbar{display:none}
.filter{color:#5d6376!important;background:#f4eee5!important;border:1px solid #eae1d6!important;padding:7px 10px!important;min-height:37px!important;border-radius:99px!important;white-space:nowrap!important;font-size:11px!important}
.filter.active{background:#623e61!important;color:#ffeacb!important;border-color:#623e61!important}
.priority-filter{font-size:12px!important;margin:9px 0 12px!important}
.item{background:#fff!important;border:1px solid #e7dfd4!important;border-radius:13px!important;box-shadow:0 2px 8px #3d2b400a!important;display:grid!important;grid-template-columns:24px minmax(0,1fr) 30px!important;gap:9px!important;padding:12px 10px!important;margin:8px 0!important;align-items:start!important;min-width:0!important}
.item.done{background:#f4f6f1!important;border-color:#dfe5d9!important;opacity:1!important}
.item.done .item-title{color:#6b7765!important}
.item-title{font-size:15px!important;font-weight:750!important;color:#273754!important;line-height:1.45!important;overflow-wrap:anywhere}
.tag{background:#eeedf4!important;border-radius:99px!important;color:#565d78!important;padding:3px 7px!important;font-size:10px!important;margin:5px 5px 4px 0!important;display:inline-block!important}
.tag.gold{background:#f9e9c8!important;color:#8b6230!important}
.delete{background:transparent!important;color:#8f7880!important;padding:5px!important;font-size:14px!important;min-height:34px!important;border:0!important}
.map-jump{min-height:38px!important;margin-top:7px!important;font-size:12px!important}
.magic-atlas{background:radial-gradient(ellipse at 49% 45%,#457486 0,#27466b 42%,#192846 88%)!important;border:1px solid #c6a46c!important;border-radius:17px!important;padding:12px 8px!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}
.magic-area{padding:8px 3px!important;min-height:86px!important;border:1px solid #d0af78!important;background:linear-gradient(145deg,#e9e4cc,#c5d1bc)!important;box-shadow:0 3px 8px #101d36b0!important}
.magic-area:nth-of-type(3n+1){background:linear-gradient(145deg,#eddcc1,#d1b3b4)!important}
.magic-area:nth-of-type(3n+2){background:linear-gradient(145deg,#e5e6c7,#aebfb7)!important}
.magic-area.active{border:2px solid #fff4bc!important;outline:2px solid #d3a66b}
.magic-area .area-name{font-size:10px!important;line-height:1.35!important;color:#24374b!important;font-weight:800!important}
.magic-area .area-icon{font-size:23px!important}
.magic-area.has-pins{box-shadow:0 0 14px #fadb96a0,0 4px 8px #12244299!important}
.magic-pin{background:#584368!important;color:#fff2d8!important}
.magic-pin.food{background:#9c4e6b!important;color:white!important}
.magic-pin.complete{background:#587264!important;color:white!important}
/* Two mutually exclusive map views. No photo badges in itinerary view. */
.map-mode-switch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;background:#f0ebe4;border:1px solid #e6ded2;border-radius:13px;padding:4px;margin:8px 0 8px}
.map-mode-switch button{display:flex!important;align-items:center;justify-content:center;gap:6px;min-height:43px!important;min-width:0!important;border-radius:10px!important;margin:0!important;padding:8px 4px!important;font-size:12px!important;line-height:1.2!important;font-weight:750!important;white-space:normal!important;background:transparent!important;color:#6b6170!important;border:1px solid transparent!important;box-shadow:none!important}
.map-mode-switch button span{font-size:18px;font-weight:400}
.map-mode-switch button[aria-pressed=true]{background:#fffdf8!important;border-color:#e7dacb!important;color:#514264!important;box-shadow:0 2px 5px #4d3f4c12!important}
.map-context{display:flex;flex-direction:column;gap:3px;margin:0 0 9px}
.map-context .map-sub{margin:0!important;font-size:12px}
.map-context .map-legend2{font-size:10px!important;gap:12px!important;margin:2px 0!important}
.map-memory-progress{font-size:11px;color:#8a6d55;font-weight:650;margin:2px 0 0}
#magic-panel[data-map-mode=memory] .map-memory-progress:empty{display:none}
#magic-panel .magic-atlas[data-mode=memory]{background:radial-gradient(ellipse at 52% 50%,#4c5273 0,#343753 48%,#222940 100%)!important;grid-template-rows:repeat(4,minmax(103px,auto))!important;gap:7px!important}
#magic-panel .magic-atlas[data-mode=memory]:before{background-size:47px 47px,67px 61px;opacity:.45}
#magic-panel .magic-atlas[data-mode=memory] .atlas-decoration{font-size:14px;color:#c7b899;opacity:.85}
#magic-panel .magic-atlas[data-mode=memory] .atlas-decoration small{font-size:9px;color:#cabba3}
#magic-panel .magic-area.memory-area{display:grid!important;grid-template-rows:minmax(56px,1fr) minmax(27px,auto);gap:4px!important;align-items:stretch!important;justify-items:stretch!important;justify-content:stretch!important;min-width:0!important;min-height:103px!important;padding:5px 5px 3px!important;border:1px solid #d5ba91!important;border-radius:9px!important;background:#fffaf0!important;color:#3c3554!important;box-shadow:0 3px 8px #12172b55!important;overflow:hidden}
#magic-panel .memory-area.active{border:1px solid #f7d88e!important;outline:2px solid #edc77e;outline-offset:1px;z-index:3}
#magic-panel .memory-area .area-name{align-self:center;font-size:10px!important;line-height:1.25!important;font-weight:720!important;color:#463e56!important;overflow-wrap:anywhere;white-space:normal}
.map-photo-frame{position:relative;display:grid;place-items:center;min-width:0;min-height:56px;border:1px dashed #d6c4b7;border-radius:5px;background:#eee5dc;overflow:hidden}
.map-photo-placeholder{font-size:22px;line-height:1;color:#ac9296;font-weight:400}
.map-cover-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none}
#magic-panel .magic-area.memory-area.has-memory-photo{grid-template-rows:minmax(80px,1fr);padding:4px!important;gap:0!important}
.memory-area.has-memory-photo .map-photo-frame{border:0;background:#eaded3;min-height:0;height:100%;width:100%;border-radius:5px}
.memory-area.has-memory-photo .map-cover-photo{opacity:1}
.memory-area.has-memory-photo .map-photo-placeholder{opacity:0}
.memory-pin{position:absolute;top:3px;right:3px;display:grid;place-items:center;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#fffbf0ed;color:#5f4764;font-size:10px;font-weight:800;line-height:1}
.collage-launch{margin:10px 0 0}
#collageOpen{display:block;width:100%;min-height:44px!important;border-radius:11px!important;background:linear-gradient(120deg,#384563,#644765)!important;color:#fff2d8!important;border:1px solid #cbb18a!important;font-size:13px!important;font-weight:750!important}
body.collage-open{overflow:hidden!important}
.collage-dialog{position:fixed;inset:0;z-index:2200;background:#20243bb8;display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:contain}
.collage-sheet{width:min(100%,580px);height:min(100%,calc(100dvh - env(safe-area-inset-top,0px)));max-height:100%;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:17px 17px calc(23px + env(safe-area-inset-bottom,0px));background:#fffaf3;color:#303b57;border-radius:22px 22px 0 0;box-shadow:0 -8px 42px #19192f50}
.collage-header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.collage-header h2{font-family:Georgia,"Hiragino Mincho ProN",serif;font-size:21px!important;line-height:1.3;margin:0!important;color:#34415e}
#collageClose{padding:0!important;min-width:42px!important;min-height:42px!important;background:#eee6dc!important;color:#5b4c62!important;border:0!important;border-radius:50%!important;font-size:25px!important;font-weight:400!important}
.collage-segments{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;border-radius:12px;padding:4px;background:#eee6de}
.collage-segments button{min-height:41px!important;padding:6px 3px!important;background:transparent!important;color:#65576d!important;border:1px solid transparent!important;border-radius:9px!important;font-size:13px!important}
.collage-segments button[aria-pressed=true]{background:#fffdf8!important;color:#5e4164!important;border-color:#e6d8c8!important;box-shadow:0 2px 7px #42304714}
.collage-help{font-size:12px;line-height:1.5;color:#746b7a;margin:10px 0}
.collage-count{font-size:13px;font-weight:800;color:#72556c;margin:8px 0}
.collage-secondary{min-height:40px!important;font-size:12px!important;background:#f1e9df!important;color:#65566b!important;border:1px solid #e5d9cc!important;border-radius:9px!important;padding:8px 11px!important;margin:6px 0 9px!important}
.collage-primary{width:100%!important;background:linear-gradient(125deg,#394866,#75526d)!important;color:#fff7e8!important;border:1px solid #c9a96e!important;border-radius:11px!important;min-height:46px!important;font-size:14px!important;font-weight:800!important;margin:12px 0 0!important;padding:9px 12px!important}
.collage-primary:disabled{opacity:.55!important}
.collage-preview-img{display:block;width:100%;max-height:58dvh;object-fit:contain;background:#eee5db;border-radius:10px;border:1px solid #e9dbca}
.collage-save-actions{display:grid;gap:8px}
.collage-download{display:block;text-align:center;min-height:42px;line-height:42px;border:1px solid #d9cbbd;border-radius:10px;background:#fffdf9;color:#5e4968;font-size:13px;font-weight:700;text-decoration:none}
.collage-status{font-size:12px;color:#985577;line-height:1.45;margin:10px 0}
.collage-status:empty{display:none}
.collage-empty{font-size:12px;color:#756b78;padding:10px}
.map-memory-panel{margin-top:11px;padding:12px;border-radius:13px;background:#fffdf9;border:1px solid #e7dfd1;color:#514661}
.map-memory-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:2px}
.map-memory-title{font-size:14px;font-weight:800;line-height:1.35;overflow-wrap:anywhere;min-width:0}
.map-memory-add{background:#76516e!important;color:white!important;border:0!important;font-size:12px!important;padding:8px 12px!important;min-height:40px!important;white-space:nowrap!important}
.map-memory-hint{font-size:12px;line-height:1.55;margin:6px 0 1px;color:#736273}
.map-memory-grid{margin-top:9px!important}
.map-memory-card{box-shadow:none!important}
.map-memory-card strong{line-height:1.4!important;font-size:12px!important}
.map-cover-select{width:100%!important;min-height:38px!important;white-space:normal!important;line-height:1.25!important;padding:7px 3px!important;margin-top:7px!important;background:#f1e7ec!important;color:#71516d!important;border:1px solid #e5d2de!important;border-radius:8px!important;font-size:11px!important;font-weight:750!important}
.map-cover-select[aria-pressed=true]{background:#647661!important;color:#fffaf0!important;border-color:#647661!important;opacity:1!important}
.memory-card-details{border-top:1px solid #eee6de;margin-top:7px;padding-top:6px;font-size:11px;color:#766a79}
.memory-card-details summary{cursor:pointer;min-height:30px;line-height:30px;user-select:none}
.memory-card-details .adventure-row-actions{display:flex;flex-wrap:wrap;gap:5px}
.map-memory-panel .adventure-error:empty{display:none}
@media(max-width:360px){#magic-panel .magic-area.memory-area{padding:4px 3px 2px!important}.map-mode-switch button{font-size:11px!important}.map-mode-switch button span{font-size:16px}}
@media(min-width:520px){#magic-panel .magic-atlas[data-mode=memory]{grid-template-rows:repeat(4,minmax(126px,auto))!important}#magic-panel .memory-area .area-name{font-size:12px!important}.map-photo-frame{min-height:75px}}
.map-result{border:1px solid #e6dac9!important;background:#fff!important;border-radius:14px!important;padding:12px!important}
.map-result-row strong{font-size:14px!important;color:#34425d!important}
.adventure-row{padding:13px 11px!important;grid-template-columns:65px minmax(0,1fr)!important;box-shadow:0 3px 8px #26314309}
.time-chip{background:linear-gradient(145deg,#354764,#67496c)!important;color:#ffebc5!important;font-variant-numeric:tabular-nums;min-height:46px}
.adventure-row-actions button{min-height:38px!important;background:#f0e9e1!important;color:#53485b!important;border:1px solid #e7ddcf!important}
.adventure-row-actions button.primary-action{background:#436050!important;color:#fff!important;border-color:#436050!important}
.adventure-day-actions button.active{background:#563c60!important;color:#fff1cb!important}
.adventure-day-actions button:not(.active){background:#f2eae0!important;color:#62576a!important;border:1px solid #e6d8c6!important}
.upcoming{background:linear-gradient(125deg,#354c72,#5e4161)!important;border:1px solid #d1b384!important;border-radius:12px!important;padding:12px!important}
.next-group{background:#fffefb!important;box-shadow:0 2px 7px #362b4808;min-width:0}
.next-group-title{color:#655167!important}
.album-grid{gap:10px!important}
.album-card{padding:8px!important;border:1px solid #e5d9c9!important;box-shadow:0 4px 10px #4630470e!important;border-radius:14px!important;background:#fffdf9!important}
.album-photo{border-radius:9px!important;aspect-ratio:4/3!important}
.album-photo-button{min-height:0!important;padding:0!important;background:transparent!important;border:0!important}
.album-placeholder{border-radius:9px!important;background:linear-gradient(135deg,#efe4d7,#ead7e5)!important;color:#ad778b!important}
.album-card strong{font-size:14px!important;margin-top:5px!important}
.album-card .adventure-meta{font-size:10px!important}
.album-card .adventure-row-actions button{font-size:11px!important;min-height:37px!important}
.adventure-lightbox{z-index:2000!important}
.adventure-lightbox button{background:#fff5e4!important;color:#38435c!important}
#birthdayPanel{border:1px solid #d3a976!important;box-shadow:0 5px 20px #d7b4bd5c!important}
#birthdayPanel h2{font-family:Georgia,serif!important;font-size:25px!important;font-weight:400!important}
#birthdayPreviewButton{display:block;width:100%;font-size:12px!important;margin:10px 0 15px!important}
footer{color:#988b84!important;font-size:10px!important;margin:0 0 9px!important;padding:6px!important}
body:has(#planner:not([hidden])) footer{display:none!important}
.magic-bottom{position:fixed;z-index:150;bottom:0;left:50%;transform:translateX(-50%);width:min(760px,100%);display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;padding:5px 8px calc(5px + env(safe-area-inset-bottom,0px));background:#fffcf7ee;border-top:1px solid #e6d8c9;box-shadow:0 -7px 22px #2f2c4b12;backdrop-filter:blur(14px)}
.magic-bottom button{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:5px 1px!important;min-height:54px!important;border:0!important;background:transparent!important;color:#777684!important;border-radius:12px!important;box-shadow:none!important;font-size:10px!important;font-weight:650!important;white-space:nowrap}
.magic-bottom button span:last-child{font-size:11px}
.magic-bottom .nav-icon{font-family:Arial,sans-serif;font-size:25px!important;line-height:1!important;color:#69647d;font-weight:400}
.magic-bottom button[aria-current=page]{background:#f0e3ea!important;color:#864664!important}
.magic-bottom button[aria-current=page] .nav-icon{color:#884966!important}
#planner[data-view=home]>[data-screen]:not([data-screen=home]),#planner[data-view=list]>[data-screen]:not([data-screen=list]),#planner[data-view=map]>[data-screen]:not([data-screen=map]),#planner[data-view=plan]>[data-screen]:not([data-screen=plan]),#planner[data-view=album]>[data-screen]:not([data-screen=album]){display:none!important}
#planner[data-view=plan]>.park-tabs,#planner[data-view=album]>.park-tabs{display:none!important}
.magic-screen-title{font-size:20px!important;font-weight:750!important;margin:12px 3px 7px!important;color:#35435b}
#planner[data-view=home] .magic-screen-title{display:none}
.magic-alert{display:block;position:fixed;z-index:160;left:50%;transform:translateX(-50%);bottom:calc(88px + env(safe-area-inset-bottom,0px));width:min(calc(100% - 28px),620px);padding:11px 15px;border:1px solid #d6b4a6;border-radius:12px;background:#fff6ee;box-shadow:0 5px 28px #342d4933;color:#8b3e45;font-size:12px;overflow-wrap:anywhere}
@media(max-width:350px){main{padding-left:9px!important;padding-right:9px!important}.panel{padding:12px!important}.magic-palace{right:9px;transform:scale(.84);transform-origin:bottom right}.magic-shortcut{grid-template-columns:29px 1fr;gap:5px;padding:8px 6px!important}.magic-short-icon{width:29px;height:34px;font-size:19px}.magic-shortcut strong{font-size:12px}}
@media(min-width:560px){header.hero.magic-hero{min-height:240px;padding:35px 40px!important}.magic-hero .hero-title{font-size:50px!important}.magic-palace{transform:scale(1.5);transform-origin:bottom right;right:32px;bottom:27px}.magic-moon{right:64px;top:26px}.magic-hero.magic-compact{min-height:80px;padding:12px 26px!important}.magic-hero.magic-compact .hero-title{font-size:28px!important}.magic-shortcuts{grid-template-columns:repeat(4,minmax(0,1fr))}.magic-shortcut{grid-template-columns:1fr;gap:6px}.magic-area .area-name{font-size:12px!important}}
header.hero.magic-hero{padding-top:calc(25px + env(safe-area-inset-top,0px))!important}
header.hero.magic-hero.magic-compact{padding:calc(12px + env(safe-area-inset-top,0px)) 21px 15px!important;min-height:calc(80px + env(safe-area-inset-top,0px))!important}
@media(prefers-reduced-motion:reduce){.magic-star,.magic-shoot{animation:none!important}.magic-shortcut,.magic-account>summary:after,#progressBar{transition:none!important;transform:none!important}}
`;
document.head.append(designCSS);
const hero=document.querySelector("header.hero");
if(hero){
 hero.classList.add("magic-hero");
 // Original geometric palace and animated stars, not a copied park image. CSS only: works offline.
 hero.innerHTML='<div class="magic-sky" aria-hidden="true"><div class="magic-moon"></div><div class="magic-shoot"></div><div class="magic-palace"><div class="palace-spire"></div><div class="palace-tower palace-left"></div><div class="palace-tower palace-center"></div><div class="palace-tower palace-right"></div><div class="palace-base"></div></div></div><div class="magic-brand"><h1 class="hero-title">Disney <span>Together</span></h1><p class="magic-subtitle">ふたりの「行きたい」を、ひとつに。</p><span class="magic-trip" id="magicTripDate">✦ 2027.1.15 – 1.16</span></div>';
 const sky=hero.querySelector(".magic-sky");
 for(let i=0;i<26;i++){const star=el("span","magic-star",i%4===0?"✦":"·");star.style.setProperty("--left",((i*37+9)%98)+"%");star.style.setProperty("--top",((i*23+7)%93)+"%");star.style.setProperty("--star-size",(i%4===0?12+i%3*4:7+i%3*3)+"px");star.style.setProperty("--alpha",String(.32+i%4*.12));star.style.setProperty("--delay",(i%7*.08)+"s");sky.append(star);}
}
const planner=$("planner"),parkNavigation=planner.querySelector(".park-tabs"),progressPanel=$("progressPercent").closest(".panel");
const oldFootnote=planner.querySelector(".footnote");if(oldFootnote)oldFootnote.dataset.screen="list";
const accountDetails=el("details","magic-account");accountDetails.open=true;
const accountSummary=el("summary","","ふたりのルーム・アカウント");
const accountState=el("span","magic-account-status","");accountSummary.append(accountState);
const accountCard=$("userLabel").closest(".account-row");
$("appPanel").prepend(accountDetails);accountDetails.append(accountSummary);
if(accountCard)accountDetails.append(accountCard);
accountDetails.append($("roomPanel"));
const homeShortcuts=el("section","magic-home");homeShortcuts.dataset.screen="home";
homeShortcuts.innerHTML='<div class="magic-home-head"><h2>ふたりの冒険</h2><span id="homeCurrentPark"></span></div><div class="magic-shortcuts" id="magicShortcuts"></div>';
// Tag sections instead of reconstructing their controls: preserves existing form listeners and data.
const homeSections=[homeShortcuts,progressPanel,nextPanel,birthdayPanel,birthdayBtn].filter(Boolean);
for(const e of homeSections)e.dataset.screen="home";
listSection.dataset.screen="list";mapPanel.dataset.screen="map";adventurePanel.dataset.screen="plan";albumPanel.dataset.screen="album";
if(progressPanel)progressPanel.before(homeShortcuts);else planner.prepend(homeShortcuts);
nextPanel.after(birthdayBtn);
const nav=el("nav","magic-bottom");nav.setAttribute("aria-label","アプリのメニュー");nav.hidden=true;
const navSpecs=[["home","⌂","ホーム"],["list","♡","リスト"],["map","⌖","マップ"],["plan","◷","予定"],["album","▣","アルバム"]];
let designView="home",designToastTimer=null;
const navButtons=new Map(),shortcutLabels=new Map();
const shortcutSpecs=[["list","♡","行きたいリスト","登録・達成チェック"],["map","⌖","パークマップ","場所をチェック"],["plan","◷","時間指定の予定","予約・パス管理"],["album","▣","思い出アルバム","写真と感想"]];
for(const [key,symbol,title] of navSpecs){
 const b=el("button",null);b.type="button";b.append(el("span","nav-icon",symbol),el("span",null,title));b.onclick=()=>showDesignView(key);navButtons.set(key,b);nav.append(b);
}
for(const [key,symbol,title,subtitle] of shortcutSpecs){
 const b=el("button","magic-shortcut");b.type="button";b.append(el("span","magic-short-icon",symbol));const text=el("div");text.append(el("strong",null,title));const sub=el("small",null,subtitle);text.append(sub);shortcutLabels.set(key,sub);b.append(text);b.onclick=()=>showDesignView(key);$("magicShortcuts").append(b);
}
document.body.append(nav);
const toast=el("div","magic-alert");toast.hidden=true;toast.setAttribute("role","status");document.body.append(toast);
function designToast(message){
 clearTimeout(designToastTimer);toast.textContent=String(message);toast.hidden=false;
 designToastTimer=setTimeout(()=>{toast.hidden=true;},5500);
}
function showDesignView(view,scroll=true){
 if(!navButtons.has(view))return;designView=view;planner.dataset.view=view;renderVisitBar();
 for(const [key,b] of navButtons){if(key===view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");}
 if(hero)hero.classList.toggle("magic-compact",view!=="home"&&!!room);
 if(scroll&&typeof window.scrollTo==="function")window.scrollTo({top:0,behavior:"auto"});
}
function showDesignConnected(on){
 nav.hidden=!on;accountDetails.open=!on;accountState.textContent=on?"● 共有中":"";
 if(!on){toast.hidden=true;showDesignView("home",false);}
 else showDesignView("home",false);
}
function updateDesignHome(){
 $("homeCurrentPark").textContent=park==="ランド"?"東京ディズニーランド":"東京ディズニーシー";
 const here=items.filter(x=>effectivePark(x)===park),waiting=here.filter(x=>!x.done).length,marked=here.filter(x=>x.type!==F&&itemLocations(x).length).length;
 shortcutLabels.get("list").textContent=here.length?"未達成 "+waiting+" 件":"登録・達成チェック";
 shortcutLabels.get("map").textContent=marked?"登録施設 "+marked+" 件":"場所をチェック";
 const p=adventureRows.filter(x=>x.kind==="plan"&&!x.done).length,m=adventureRows.filter(x=>x.kind==="memory").length;
 shortcutLabels.get("plan").textContent=p?"未完了 "+p+" 件":"予約・パス管理";
 shortcutLabels.get("album").textContent=m?"思い出 "+m+" 件":"写真と感想";
}
showDesignView("home",false);updateDesignHome();
document.addEventListener("visibilitychange",()=>{
 if(document.hidden||!hero)return;
 const stars=hero.querySelectorAll(".magic-star,.magic-shoot");
 stars.forEach(star=>{star.style.animation="none";});
 void hero.offsetWidth;
 stars.forEach(star=>{star.style.animation="";});
});
function setStatus(error,prefix=""){const message=prefix+String(error?.message||error||"");msg("roomMessage",message);if(room)designToast(message);else accountDetails.open=true;}
async function loadItems(){
 if(!room)return;const rid=room.id,seq=++loadSeq;
 const {data,error}=await sb.from("disney_items").select("*").eq("room_id",rid).order("created_at");
 if(seq!==loadSeq||room?.id!==rid)return;
 if(error){setStatus(error,"リスト取得エラー: ");return;}
 const next=data||[];if(JSON.stringify(next)!==JSON.stringify(items)){items=next;render();}
}
async function activateRoom(data,epoch=authEpoch){
 const r=Array.isArray(data)?data[0]:data;
 if(epoch!==authEpoch||!user)return false;
 if(!r?.id||!r?.invite_code){setStatus("ルーム情報が取得できませんでした。");return false;}
 if(channel){const old=channel;channel=null;await sb.removeChannel(old);}
 if(epoch!==authEpoch||!user)return false;
 if(refreshTimer)clearInterval(refreshTimer);
 room=r;items=[];clearAdventure();rememberRoomId(user.id,r.id);showRoomRetry(false);$("joinCode").value="";
 items=[];focusId=null;focusArea=null;render();
 show("roomInfo",true);show("planner",true);showDesignConnected(true);msg("inviteCode",room.invite_code);msg("roomMessage","ルームに接続しました。次回もこのルームを自動で開きます。");
 const rid=room.id;
 channel=sb.channel("room-"+rid+"-"+Date.now()).on("postgres_changes",{event:"*",schema:"public",table:"disney_items",filter:"room_id=eq."+rid},()=>{if(room?.id===rid)loadItems();}).subscribe(status=>{
 if(room?.id===rid){msg("syncState",status==="SUBSCRIBED"?"● リアルタイム共有中":"● 自動再取得で同期中");if(status==="SUBSCRIBED")loadItems();}
 });
 // Periodic authenticated reads also sync deletion and keep the list usable if Realtime is disabled.
 refreshTimer=setInterval(()=>{if(room?.id===rid&&!document.hidden){loadItems();if(!adventureBusy)loadAdventure();}},15000);
 await Promise.all([loadItems(),loadAdventure()]);
 return true;
}
function sameAccount(uid,epoch){return user?.id===uid&&authEpoch===epoch;}
async function verifiedRoom(uid,saved){
 // Request only membership IDs first, avoiding a brittle nested PostgREST relationship.
 // The stored ID is a preference, not proof of membership; both reads are authenticated.
 let membership=sb.from("room_members").select("room_id").eq("user_id",uid);
 if(saved)membership=membership.eq("room_id",saved);
 else membership=membership.order("room_id",{ascending:true}).limit(1);
 const {data,error}=await membership.maybeSingle();if(error)throw error;
 if(!data?.room_id)return null;
 const {data:r,error:roomError}=await sb.from("disney_rooms").select("id, invite_code").eq("id",data.room_id).maybeSingle();
 if(roomError)throw roomError;
 if(!r?.id||!r?.invite_code)throw new Error("所属ルームの情報を読み込めません。");
 return r;
}
function restoreRoom(uid,epoch){
 if(!sameAccount(uid,epoch))return Promise.resolve(false);
 if(roomLookup)return roomLookup;
 $("createRoomBtn").disabled=$("joinRoomBtn").disabled=true;showRoomRetry(false);msg("roomMessage","参加済みルームを確認中…");
 const pending=(async()=>{
  try{
   const saved=readRoomId(uid);
   let found=saved?await verifiedRoom(uid,saved):null;
   if(!sameAccount(uid,epoch))return false;
   if(saved&&!found)forgetRoomId(uid);
   if(!found)found=await verifiedRoom(uid,null);
   if(!sameAccount(uid,epoch))return false;
   if(found)return await activateRoom(found,epoch);
   msg("roomMessage","参加済みのルームが見つかりません。初めての場合は、作成または招待コードで参加してね。");return false;
  }catch(e){
   if(sameAccount(uid,epoch)){setStatus(e,"ルーム復元エラー: ");showRoomRetry(true);}
   return false;
  }finally{
   if(sameAccount(uid,epoch)){$("createRoomBtn").disabled=$("joinRoomBtn").disabled=false;}
  }
 })();
 roomLookup=pending;
 pending.finally(()=>{if(roomLookup===pending)roomLookup=null;});
 return pending;
}
function clearAuthUI(){
 authEpoch++;loadSeq++;roomLookup=null;signedInId=null;user=null;room=null;items=[];focusId=null;focusArea=null;clearAdventure();
 if(refreshTimer){clearInterval(refreshTimer);refreshTimer=null;}
 if(channel){const old=channel;channel=null;Promise.resolve(sb.removeChannel(old)).catch(()=>{});}
 show("roomInfo",false);show("planner",false);showDesignConnected(false);show("appPanel",false);show("authPanel",true);showRoomRetry(false);
 $("inviteCode").textContent="";$("joinCode").value="";$("password").value="";
 msg("roomMessage","");msg("syncState","");$("itemsList").replaceChildren();$("magicAtlas").replaceChildren();$("mapResults").replaceChildren();
 $("createRoomBtn").disabled=$("joinRoomBtn").disabled=false;
}
async function signedIn(u){
 if(!u?.id)return;
 if(signedInId===u.id)return roomLookup;
 if(signedInId&&signedInId!==u.id)clearAuthUI();
 const epoch=++authEpoch;signedInId=u.id;user=u;msg("userLabel",u.email||u.id.slice(0,8));$("password").value="";
 show("authPanel",false);show("appPanel",true);
 return restoreRoom(u.id,epoch);
}
function finishAuthStartup(){
 authStarting=false;$("signupBtn").disabled=$("loginBtn").disabled=false;
 if(!user&&$("authMessage").textContent==="ログイン状態を確認中…")msg("authMessage","");
}

async function auth(mode){
 if(authStarting||!sb)return;
 const a=$("email").value.trim(),p=$("password").value;
 if(!a||!p){msg("authMessage","メールアドレスとパスワードを入力してね。");return;}
 $("signupBtn").disabled=$("loginBtn").disabled=true;
 try{
 const {data,error}=mode==="signup"?await sb.auth.signUp({email:a,password:p}):await sb.auth.signInWithPassword({email:a,password:p});
 if(error)msg("authMessage",error.message);
 else if(data?.session){msg("authMessage","ログインしました。");await signedIn(data.session.user);}
 else msg("authMessage","確認メールを開いてからログインしてね。");
 }catch(e){msg("authMessage",e.message);}finally{$("signupBtn").disabled=$("loginBtn").disabled=false;}
}
$("signupBtn").onclick=()=>auth("signup");$("loginBtn").onclick=()=>auth("login");
$("logoutBtn").onclick=async()=>{try{const{error}=await sb.auth.signOut({scope:"local"});if(error)throw error;clearAuthUI();finishAuthStartup();msg("authMessage","ログアウトしました。");}catch(e){setStatus(e);}};
async function roomRPC(name,args){
 $("createRoomBtn").disabled=$("joinRoomBtn").disabled=true;
 const epoch=authEpoch;
 try{const{data,error}=await sb.rpc(name,args);if(error)throw error;if(epoch===authEpoch)await activateRoom(data,epoch);}catch(e){if(epoch===authEpoch)setStatus(e);}finally{if(epoch===authEpoch)$("createRoomBtn").disabled=$("joinRoomBtn").disabled=false;}
}
$("createRoomBtn").onclick=()=>{if(room&&!confirm("現在とは別のルームを作成しますか？"))return;roomRPC("create_disney_room");};
$("joinRoomBtn").onclick=()=>{const code=$("joinCode").value.trim().toUpperCase();if(!code){setStatus("招待コードを入力してね。");return;}roomRPC("join_disney_room",{p_invite_code:code});};
$("copyCodeBtn").onclick=async()=>{if(!room)return;try{await navigator.clipboard.writeText(room.invite_code);msg("roomMessage","招待コードをコピーしました！");}catch{msg("roomMessage","上の招待コードを長押ししてコピーしてね。");}};
document.querySelectorAll(".park-tab").forEach(b=>b.onclick=()=>{choosePark(b.dataset.park);render();});
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
$("priorityOnly").onchange=e=>{priorityOnly=e.target.checked;render();};
$("showAddBtn").onclick=()=>{show("addForm",$("addForm").hidden);refreshPreview();if(!$("addForm").hidden)$("itemName").focus();};
$("itemType").onchange=()=>{selection=null;browseMode="";refreshPreview();};$("itemName").oninput=()=>{selection=null;browseMode="";refreshPreview();};
$("addForm").onsubmit=async e=>{
 e.preventDefault();if(!room)return;
 const type=$("itemType").value,name=$("itemName").value.trim(),m=selectedMatch();if(!name)return;
 let target=park,place="";
 if(type===F){const fs=m?[m]:foodMatches(name,park);const locs=fs.flatMap(f=>f.locations);if(locs.length&&!locs.some(l=>l.park===park))target=locs[0].park;}
 else if(m){target=m.park;place=m.area;}
 const submit=$("addForm").querySelector('button[type="submit"]');submit.disabled=true;msg("addStatus","");
 try{
 const payload={room_id:room.id,park:target,type,name,place,priority:$("itemPriority").checked,done:false,created_by:user.id};
 const{error}=await sb.from("disney_items").insert(payload);if(error)throw error;
 $("addForm").reset();show("addForm",false);choosePark(target);
 // Keep newly added item visible even if the previous list was filtered.
 filter="すべて";priorityOnly=false;$("priorityOnly").checked=false;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));
 await loadItems();
 }catch(e){msg("addStatus",e.message);}finally{submit.disabled=false;}
};
async function toggleItem(item,done){
 if(done&&item.type===R){
  const status=rideStatus(item);
  if(status.closed){designToast("この日は休止予定・休止中のため達成できないよ。");render();return;}
  if(!status.confirmed){
   if(!confirm("公式アプリ等で運営中と確認し、実際に体験した？")){render();return;}
   saveRideState(item,"open");
  }
 }
 try{const{error}=await sb.from("disney_items").update({done}).eq("room_id",room.id).eq("id",item.id);if(error)throw error;await loadItems();}catch(e){setStatus(e);render();}}
async function deleteItem(item){if(!confirm("この項目を削除しますか？"))return;try{const{error}=await sb.from("disney_items").delete().eq("room_id",room.id).eq("id",item.id);if(error)throw error;await loadItems();}catch(e){setStatus(e);}}
let lastSeenVisitDate=day0;
document.addEventListener("visibilitychange",()=>{if(!document.hidden){const today=japanNow().date;if(today!==lastSeenVisitDate&&isTripDay(today)){visitDay=today;refreshPreview();if(room)render();}lastSeenVisitDate=today;if(room){loadItems();loadAdventure();}else if(user&&!roomLookup)restoreRoom(user.id,authEpoch);}});
window.addEventListener("online",()=>{if(room){loadItems();loadAdventure();}else if(user&&!roomLookup)restoreRoom(user.id,authEpoch);});
refreshPreview();
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").then(r=>r.update()).catch(()=>{});
try{
 if(!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||cfg.SUPABASE_URL.includes("YOUR-PROJECT")||cfg.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE")||!window.supabase)throw new Error("Supabaseの接続設定を確認してください。");
 msg("authMessage","ログイン状態を確認中…");$("signupBtn").disabled=$("loginBtn").disabled=true;
 // Keep the SDK's original project-specific storage key, so sessions from older versions remain readable.
 sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 // Defer database operations outside the auth event callback to avoid a Supabase auth lock.
 sb.auth.onAuthStateChange((event,session)=>{
  setTimeout(()=>{
   if(session?.user){signedIn(session.user);finishAuthStartup();}
   else if(event==="SIGNED_OUT"){clearAuthUI();finishAuthStartup();}
   else if(event==="INITIAL_SESSION")finishAuthStartup();
  },0);
 });
 sb.auth.getSession().then(({data,error})=>{
  if(error)msg("authMessage","ログイン状態の確認: "+error.message);
  else if(data?.session?.user)signedIn(data.session.user);
 }).catch(e=>msg("authMessage",e.message)).finally(finishAuthStartup);
}catch(e){msg("authMessage",e.message);$("signupBtn").disabled=$("loginBtn").disabled=true;}
})();
