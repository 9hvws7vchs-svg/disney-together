/* Disney Together - Ver.4: adventure planner and birthday diary. Existing Supabase schema; no migration required. */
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

const foods=[];
function food(name,aliases,rows,url){foods.push({name,aliases,locations:rows.map(([park,area,store])=>({park,area,store,url:typeof url==="function"?url(park):url}))});}
const popcornURL=p=>TDR+base(p)+"/food/popcorn_taste.html";
const wagon=s=>"ポップコーンワゴン（"+s+"）";
const popcorn=(flavor,aliases,rows)=>food("ポップコーン "+flavor+"味",[flavor,flavor+"ポップコーン",flavor+"味ポップコーン","ポップコーン"+flavor,...aliases],rows,popcornURL);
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
food("ミッキーワッフル",["ワッフル"],[[L,"ワールドバザール","グレートアメリカン・ワッフルカンパニー"]],TDR+"tdl/restaurant/food/304/");
food("ギョウザドッグ",["餃子ドッグ","ぎょうざドッグ"],[[L,"アドベンチャーランド","ボイラールーム・バイツ"],[S,"ミステリアスアイランド","ノーチラスギャレー"]],TDR+"food/101/");
food("リトルグリーンまん",["リトルグリーンマン","グリーンまん"],[[L,"トゥモローランド","ソフトランディング"],[L,"トゥモローランド","パン・ギャラクティック・ピザ・ポート"],[L,"トゥモローランド","プラズマ・レイズ・ダイナー"],[S,"メディテレーニアンハーバー","ザンビーニ・ブラザーズ・リストランテ"],[S,"アメリカンウォーターフロント","ニューヨーク・デリ"],[S,"ロストリバーデルタ","ユカタン・ベースキャンプ・グリル"],[S,"ロストリバーデルタ","ユカタン・ベースキャンプ・グリル（テイクアウトカウンター）"]],TDR+"food/1779/");
food("ミッキーチュロス（シナモン）",["シナモンチュロス","ミッキーチュロスシナモン"],[[L,"クリッターカントリー","ラケッティのラクーンサルーン"],[L,"トゥモローランド","トゥモローランド・テラス"],[S,"アメリカンウォーターフロント","ハイタイド・トリート"],[S,"ロストリバーデルタ","ミゲルズ・エルドラド・キャンティーナ"]],TDR+"food/4644/");
food("ミッキーチュロス（クッキー＆クリーム）",["クッキークリームチュロス"],[[S,"メディテレーニアンハーバー","ザンビーニ・ブラザーズ・リストランテ"]],TDR+"food/4595/");
food("スモークターキーレッグ",["ターキーレッグ","ターキー"],[[L,"ウエスタンランド","カウボーイ・クックハウス"],[L,"ウエスタンランド","キャンプ・ウッドチャック・キッチン"],[S,"メディテレーニアンハーバー","リフレスコス"]],TDR+"food/128/");

const foodNorm=s=>norm(s).replace(/の(?=きゃらめる|しょうゆ|みるく|かれー|そると|ぶらっく|はにー|こーん|すとろべりー|そるてぃ|ちぇだー|がーりっく|ぽっぷこーん)/g,"");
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
 const exact=match(name,F,p);if(exact)return [exact];
 // Broad food wishes intentionally expand to multiple flavors, but never to unrelated dishes.
 const q=norm(name);
 if(q===norm("ポップコーン"))return foods.filter(x=>x.name.startsWith("ポップコーン"));
 if([norm("チュロス"),norm("ミッキーチュロス")].includes(q))return foods.filter(x=>x.name.includes("チュロス"));
 return [];
}
function effectivePark(item){
 return item.type===F?item.park:(match(item.name,item.type,item.park)?.park||item.park);
}
function itemLocations(item){
 if(item.type===F){
  return foodMatches(item.name,item.park).flatMap(x=>x.locations.filter(l=>l.park===item.park).map(l=>({...l,label:l.store,menu:x.name,id:item.id,type:F,done:item.done})));
 }
 const f=match(item.name,item.type,item.park);
 if(f)return [{park:f.park,area:f.area,label:f.name,id:item.id,type:item.type,done:item.done,url:f.url}];
 const area=areaDefs[item.park]?.find(([a])=>norm(a)===norm(item.place));
 return area?[{park:item.park,area:area[0],label:item.name,id:item.id,type:item.type,done:item.done,url:official(item.park,item.type)}]:[];
}
const el=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!=null)e.textContent=content;return e;};
const cfg=window.DISNEY_CONFIG||{};
let sb=null,user=null,room=null,items=[],park=L,filter="すべて",priorityOnly=false,channel=null,focusId=null,focusArea=null,signedInId=null,loadSeq=0,refreshTimer=null,selection=null,authEpoch=0,roomLookup=null,authStarting=true;
const show=(id,on)=>$(id).hidden=!on;
// Only store a room identifier, per account and project. Supabase itself stores/refreshes the session.
// Never save a password, secret key, or invitation code in a separate client-side record.
const roomKey=uid=>"disney-together:last-room:"+cfg.SUPABASE_URL+":"+uid;
function readRoomId(uid){try{return localStorage.getItem(roomKey(uid));}catch{return null;}}
function rememberRoomId(uid,id){try{localStorage.setItem(roomKey(uid),String(id));}catch{}}
function forgetRoomId(uid){try{localStorage.removeItem(roomKey(uid));}catch{}}
function storageAvailable(){try{const key="disney-together:storage-probe";localStorage.setItem(key,"1");localStorage.removeItem(key);return true;}catch{return false;}}
const canPersist=storageAvailable();
const msg=(id,value)=>$(id).textContent=value;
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
const originalPlace=$("itemPlace"); if(originalPlace){originalPlace.closest("label").hidden=true;originalPlace.closest("label").style.display="none";originalPlace.disabled=true;}
$("itemName").placeholder="例：インディージョーンズ、キャラメルポップコーン";
const preview=el("div","",null);preview.id="placePreview";preview.setAttribute("aria-live","polite");
const choices=el("div","",null);choices.id="matchChoices";choices.hidden=true;
$("itemName").closest("label").after(preview,choices);
const addStatus=el("p","",null);addStatus.id="addStatus";addStatus.setAttribute("role","status");$("addForm").append(addStatus);
const mapPanel=el("section","panel");mapPanel.id="magic-panel";
mapPanel.innerHTML='<div class="map-top"><h2>ふたりの魔法のマップ</h2><button type="button" class="map-clear" id="mapReset" hidden>全体に戻る</button></div><p class="map-sub" id="mapSubtitle"></p><div class="map-legend2"><span>📍 行きたい場所</span><span>🍿 フード販売候補</span><span>✓ 達成済み</span></div><div id="magicAtlas" class="magic-atlas" aria-label="パークのエリア概略図"></div><div id="mapResults" class="map-result" aria-live="polite"></div><p class="map-note">エリアの位置関係をイメージしたオリジナル概略図です。正確な施設位置・徒歩経路ではありません。フードは2026年12月29日確認の掲載情報で、営業・販売状況は当日公式情報を確認してね。<br><a id="officialMap" target="_blank" rel="noopener noreferrer">公式パークマップ</a> ／ <a id="officialFood" target="_blank" rel="noopener noreferrer">公式フード一覧</a></p>';
$("itemsList").closest("section").after(mapPanel);
const sync=el("p","sync-state","");sync.id="syncState";$("roomMessage").after(sync);
const retryRoom=el("button","map-clear","参加済みルームを再確認");retryRoom.type="button";retryRoom.hidden=true;retryRoom.style.display="none";$("roomMessage").after(retryRoom);
function showRoomRetry(on){retryRoom.hidden=!on;retryRoom.style.display=on?"inline-block":"none";}
retryRoom.onclick=()=>{if(user&&!room)restoreRoom(user.id,authEpoch);};
const storageNote=el("p","map-note","このブラウザではログイン状態を保存できない可能性があります。通常のSafariまたはホーム画面に追加した同じアプリで開いてね。");storageNote.hidden=canPersist;storageNote.style.display=canPersist?"none":"block";$("authMessage").after(storageNote);
function choosePark(p){park=p;focusId=null;focusArea=null;selection=null;document.querySelectorAll(".park-tab").forEach(x=>x.classList.toggle("active",x.dataset.park===p));refreshPreview();}
function selectedMatch(){const type=$("itemType").value;const q=$("itemName").value;return selection&&selection.type===type&&selection.query===q?selection.value:match(q,type,park);}
function refreshPreview(){
 const type=$("itemType").value,q=$("itemName").value.trim(),m=selectedMatch();
 preview.replaceChildren();choices.replaceChildren();choices.hidden=true;
 if(!q){preview.textContent=type===F?"食べたいメニューだけ入力。お店はあとで地図に表示するよ。":"施設名を入れるとパーク・エリアを自動で表示するよ。";return;}
 if(type===F){
  const fs=m?[m]:foodMatches(q,park);
  if(fs.length){
   const here=fs.flatMap(f=>f.locations).filter(l=>l.park===park),other=fs.flatMap(f=>f.locations).filter(l=>l.park!==park);
   preview.textContent=here.length?(park+"：販売候補 "+here.length+"か所を登録できます。"):(other.length?other[0].park+"に販売候補があります。追加するとそちらのパークへ切り替わります。":"販売場所は未登録です。");
  }else preview.textContent="販売場所が見つからなくても、食べたいリストには登録できるよ。";
 }else if(m)preview.textContent="📍 "+m.park+" ／ "+m.area;
 else preview.textContent="場所未登録。候補があれば選んでね（そのまま追加もできます）。";
 if(m)return;
 const hits=candidates(q,type,park).slice(0,6);
 if(!hits.length)return;
 choices.hidden=false;
 hits.forEach(x=>{const b=el("button",null,x.name);b.type="button";const sub=el("span",null,type===F?Array.from(new Set(x.locations.map(l=>l.park))).join("・"):x.park+" ／ "+x.area);b.append(sub);b.onclick=()=>{$("itemName").value=x.name;selection={type,query:x.name,value:x};refreshPreview();};choices.append(b);});
}
function mapPins(){
 const pool=items.filter(x=>effectivePark(x)===park);
 if(focusId){const item=pool.find(x=>String(x.id)===String(focusId));if(item)return itemLocations(item);focusId=null;}
 return pool.filter(x=>x.type!==F).flatMap(itemLocations);
}
function renderMap(){
 const atlas=$("magicAtlas"),result=$("mapResults");
 const pins=mapPins(),focused=focusId?items.find(x=>String(x.id)===String(focusId)):null;
 atlas.replaceChildren();result.replaceChildren();
 $("mapReset").hidden=!focusId&&!focusArea;
 $("mapSubtitle").textContent=focused?(focused.type===F?"🍿 "+focused.name+" の販売候補":"📍 "+focused.name+" の場所"):"リストの施設に自動で印がつきます。エリアを押すと詳しい場所がわかるよ。";
 $("officialMap").href=TDR+base(park)+"/map.html";$("officialFood").href=TDR+base(park)+"/restaurant/";
 for(const [area,symbol,col,row] of areaDefs[park]){
  const aPins=pins.filter(x=>x.area===area);
  const tile=el("button","magic-area"+(aPins.length?" has-pins":"")+(focusArea===area?" active":""));
  tile.type="button";tile.style.gridColumn=String(col+1);tile.style.gridRow=String(row+1);
  tile.setAttribute("aria-label",area+"、"+aPins.length+"件");
  tile.append(el("span","area-icon",symbol),el("span","area-name",area));
  if(aPins.length){
   const done=aPins.every(x=>x.done),foodPin=aPins.every(x=>x.type===F);
   tile.append(el("span","magic-pin"+(foodPin?" food":"")+(done?" complete":""),(done?"✓":(foodPin?"🍿":"📍").repeat(Math.min(aPins.length,3)))+" "+aPins.length));
  }
  tile.onclick=()=>{focusArea=focusArea===area?null:area;renderMap();};
  atlas.append(tile);
 }
 const deco=el("div","atlas-decoration","✦");
 deco.style.gridColumn="2";deco.style.gridRow=park===L?"2 / span 2":"3";
 deco.append(el("small","",park===L?"魔法の広場":"星の海"));
 atlas.append(deco);
 const start=el("div","atlas-decoration","⬆");start.style.gridColumn="3";start.style.gridRow="4";start.append(el("small","","入口側"));atlas.append(start);
 const visible=focusArea?pins.filter(x=>x.area===focusArea):pins;
 const head=el("h3",null,focusArea?focusArea+" · "+visible.length+"件":focused?(focused.type===F?"販売店舗 "+visible.length+"か所":"場所 "+visible.length+"件"):"ふたりの行きたい場所 "+visible.length+"件");
 result.append(head);
 if(!visible.length){
  const note=el("p","map-sub",focused?(focused.type===F?"このパークで該当する販売情報が見つかりません。公式サイトでも確認してね。":"この施設の位置は未登録です。公式マップで確認してね。"):focusArea?"このエリアにはまだ印がありません。":"施設を追加すると自動でピンが表示されるよ。フードはリストから選んでね。");
  result.append(note);
 }
 visible.forEach(pin=>{
  const row=el("div","map-result-row");row.append(el("span","magic-pin"+(pin.type===F?" food":""),pin.done?"✓":icon(pin.type)));
  const detail=el("div");detail.append(el("strong",null,pin.label),el("small",null,pin.area+(pin.menu?" ／ "+pin.menu:"")));
  const link=el("a",null,"公式情報を確認");link.href=pin.url;link.target="_blank";link.rel="noopener noreferrer";detail.append(link);row.append(detail);result.append(row);
 });
}
function focusItem(item){
 const p=effectivePark(item);if(p!==park)choosePark(p);
 focusId=item.id;focusArea=null;renderMap();mapPanel.scrollIntoView({behavior:"smooth",block:"start"});
}
$("mapReset").onclick=()=>{focusId=null;focusArea=null;renderMap();};
function render(){
 const all=items.filter(x=>effectivePark(x)===park),done=all.filter(x=>x.done).length,pct=all.length?Math.round(done/all.length*100):0;
 msg("progressPercent",pct+"%");$("progressBar").style.width=pct+"%";msg("progressText",done+" 件クリア / 全 "+all.length+" 件");
 const count=t=>{const a=all.filter(x=>x.type===t);return a.filter(x=>x.done).length+"/"+a.length;};
 msg("foodCount",count(F));msg("rideCount",count(R));msg("spotCount",count(H));
 const shown=all.filter(x=>(filter==="すべて"||x.type===filter)&&(!priorityOnly||x.priority));
 const list=$("itemsList");list.replaceChildren();
 if(!shown.length)list.append(el("div","empty","✨ まだ項目がありません。行きたい場所や食べたいものを追加してね。"));
 shown.forEach(x=>{
  const locs=itemLocations(x),card=el("div","item"+(x.done?" done":"")),check=el("input");check.type="checkbox";check.checked=!!x.done;check.setAttribute("aria-label",x.name+"を達成");check.onchange=()=>toggleItem(x,check.checked);
  const info=el("div");info.append(el("div","item-title",x.name),el("span","tag",x.type));if(x.priority)info.append(el("span","tag gold","⭐ 絶対行きたい"));
  const caption=x.type===F?(locs.length?"🍿 販売候補 "+locs.length+"か所":"販売場所未登録"):(locs.length?"📍 "+locs[0].area:"📍 "+(x.place||"場所未登録"));
  info.append(el("div","item-meta",caption));
  if(x.done)info.append(el("div","item-meta","✓ 達成！"));
  const jump=el("button","map-jump",x.type===F?"販売場所を地図で見る":"地図で見る");jump.type="button";jump.onclick=()=>focusItem(x);info.append(jump);
  if(x.done)info.append(button("📷 思い出に残す",()=>openMemory(null,x),"map-jump"));
  const del=el("button","delete","✕");del.type="button";del.setAttribute("aria-label",x.name+"を削除");del.onclick=()=>deleteItem(x);card.append(check,info,del);list.append(card);
 });
 renderMap();
 renderNext();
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
const day0=japanNow().date;
let adventureRows=[],adventureAvailable=false,adventureError="",adventureBusy=false,adventureSeq=0,adventureScope=0,planEdit=null,memoryEdit=null,albumLimit=8;
let adventureDay=TRIP_DAYS.includes(day0)?day0:TRIP_DAYS[0],albumDay="",nextPark=null,nextArea="",birthdayPreview=false,birthdayDismissed=false;
const photos=new Map();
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
albumPanel.innerHTML='<div class="adventure-heading"><h2>📷 ふたりの思い出アルバム</h2><button type="button" id="memoryAdd" class="map-clear">＋ 思い出</button></div><label>日付で絞り込み<select id="albumDay"><option value="">すべての思い出</option><option value="2027-01-15">1/15 誕生日</option><option value="2027-01-16">1/16</option></select></label><form id="memoryForm" class="adventure-form" hidden><label>タイトル<input id="memoryTitle" maxlength="100" required placeholder="例：初めて一緒にソアリン！"></label><div class="adventure-grid2"><label>日付<input id="memoryDate" type="date" required></label><label>パーク<select id="memoryPark"><option>ランド</option><option>シー</option></select></label></div><label>達成した項目（任意）<select id="memoryLinked"></select></label><label>思い出メモ<textarea id="memoryNote" maxlength="1500" placeholder="ふたりの感想を残そう♡"></textarea></label><label>写真（任意・1枚）<input id="memoryPhoto" type="file" accept="image/*"></label><label id="removePhotoLabel" hidden><input id="removePhoto" type="checkbox"> 保存済み写真を削除</label><p class="adventure-status">写真は共有ルームに圧縮して保存します。原本はiPhoneの写真アプリに残してね。</p><div class="adventure-form-buttons"><button type="submit">思い出を保存</button><button type="button" id="memoryCancel" class="map-clear">キャンセル</button></div></form><p id="memoryMessage" class="adventure-error" role="status"></p><div id="memoryGrid" class="album-grid"></div><button id="moreMemories" type="button" class="map-clear" hidden>もっと見る</button><p class="adventure-status">共有ルーム内でのみ閲覧できるように保存します。新しい予定・思い出は約15秒ごとに自動更新。</p>';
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
birthdayBtn.onclick=()=>{birthdayPreview=true;renderBirthday();birthdayPanel.scrollIntoView({behavior:"smooth",block:"start"});};
function hasMatchTime(d,t){return new Date(d+"T"+timeText(t)+":00+09:00").getTime();}
function sortedPlans(rows,day){return rows.filter(x=>x.kind==="plan"&&x.entry_date===day).sort((a,b)=>timeText(a.start_time).localeCompare(timeText(b.start_time))||String(a.title).localeCompare(String(b.title)));}
function nextAppointment(rows,day,p,now=Date.now()){
 return sortedPlans(rows,day).filter(x=>!x.done&&x.park===p&&(hasMatchTime(x.entry_date,x.start_time)>=now||(x.end_time&&hasMatchTime(x.entry_date,x.end_time)>now)))[0]||null;
}
function makeNextGroups(source,p,area){
 const groups=new Map();
 source.filter(x=>!x.done&&effectivePark(x)===p).sort((a,b)=>Number(!!b.priority)-Number(!!a.priority)).forEach(x=>{
  const a=[...new Set(itemLocations(x).map(l=>l.area))];if(!a.length)a.push("場所未登録");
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
 const arrival=nextAppointment(adventureRows,adventureDay,park);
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
   const locs=itemLocations(x).filter(l=>l.area===area);if(x.type===F&&locs.length)label.append(el("small","adventure-meta",locs.map(l=>l.store||l.label).join(" ／ ")));
   const action=button("地図",()=>focusItem(x),"map-jump");row.append(label,action);group.append(row);
  });box.append(group);
 }
}
$("nextArea").onchange=()=>{nextArea=$("nextArea").value;renderNext();};$("nextMap").onclick=()=>mapPanel.scrollIntoView({behavior:"smooth",block:"start"});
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
function openMemory(row=null,item=null){
 if(!adventureAvailable)return;
 memoryEdit=row?.id||null;$("memoryTitle").value=row?.title||item?.name||"";$("memoryDate").value=row?.entry_date||(TRIP_DAYS.includes(japanNow().date)?japanNow().date:adventureDay);$("memoryPark").value=row?.park||(item?effectivePark(item):park);linkedOptions(row?.linked_item||item?.name||"");$("memoryNote").value=row?.note||"";$("memoryPhoto").value="";$("removePhoto").checked=false;$("removePhotoLabel").hidden=!row?.has_photo;$("memoryMessage").textContent="";$("memoryForm").hidden=false;albumPanel.scrollIntoView({behavior:"smooth",block:"start"});
}
$("memoryAdd").onclick=()=>openMemory();$("memoryCancel").onclick=()=>{$("memoryForm").hidden=true;memoryEdit=null;$("memoryPhoto").value="";};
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
function renderAlbum(){
 const grid=$("memoryGrid");grid.replaceChildren();$("moreMemories").hidden=true;
 if(!adventureAvailable){empty(grid,adventureError||"共有アルバムを読み込み中…");return;}
 const rows=adventureRows.filter(x=>x.kind==="memory"&&(!albumDay||x.entry_date===albumDay)).sort((a,b)=>b.entry_date.localeCompare(a.entry_date)||String(b.created_at).localeCompare(String(a.created_at)));
 if(!rows.length){empty(grid,"まだ写真や思い出はありません。ふたりの記録を残そう♡");return;}
 for(const x of rows.slice(0,albumLimit)){
  const card=el("div","album-card");
  if(x.has_photo){
   const holder=el("div","album-placeholder","📷");
   card.append(holder);const scope=adventureScope;
   photoFor(x).then(src=>{
    if(scope!==adventureScope||!holder.isConnected)return;
    if(!src){holder.textContent="写真を取得できません";return;}
    const img=el("img","album-photo");img.alt=x.title;img.src=src;
    const b=button("",()=>{$("adventureFullPhoto").src=src;lightbox.hidden=false;},"album-photo-button");b.setAttribute("aria-label",x.title+"の写真を拡大");b.append(img);holder.replaceWith(b);
   });
  }else card.append(el("div","album-placeholder","♡"));
  card.append(el("strong","",x.title),el("span","adventure-meta",prettyDate(x.entry_date)+" ・ "+x.park));
  if(x.linked_item)card.append(el("span","adventure-meta","✓ "+x.linked_item));
  if(x.note)card.append(el("p","adventure-note",x.note));
  const btns=el("div","adventure-row-actions");btns.append(button("編集",()=>openMemory(x)),button("削除",()=>removeEntry(x,"memoryMessage")));card.append(btns);grid.append(card);
 }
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
 const payload={title,entry_date:date,park:$("memoryPark").value,category:"思い出",note:$("memoryNote").value,linked_item:$("memoryLinked").value};const file=$("memoryPhoto").files?.[0];submit.disabled=true;msg("memoryMessage",file?"写真を圧縮して保存中…":"保存中…");
 try{if(file)payload.photo_data=await compressPhoto(file);else if($("removePhoto").checked||!id)payload.photo_data=null;if(scope!==adventureScope)return;
 if(await writeEntry("memory",id,payload,"memoryMessage")){$("memoryForm").hidden=true;memoryEdit=null;$("memoryPhoto").value="";albumDay="";$("albumDay").value="";albumLimit=8;renderAlbum();}
 }catch(e){if(scope===adventureScope)msg("memoryMessage",e.message);}finally{submit.disabled=false;}
};
function clearAdventure(){
 adventureScope++;adventureSeq++;adventureBusy=false;adventureRows=[];adventureAvailable=false;adventureError="";photos.clear();planEdit=null;memoryEdit=null;albumLimit=8;albumDay="";$("albumDay").value="";$("planForm").hidden=true;$("memoryForm").hidden=true;$("memoryPhoto").value="";msg("planMessage","");msg("memoryMessage","");closePhoto();birthdayPreview=false;renderExtra();
}
function renderExtra(){renderBirthday();renderPlan();renderNext();renderAlbum();}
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
  if(changed)renderExtra();else{renderBirthday();renderNext();}
 }catch(e){if(scope===adventureScope&&seq===adventureSeq){adventureAvailable=false;adventureError="追加機能を読み込めません。SupabaseでVer.4のSQLを実行済みか確認してね。 ("+String(e.message||e)+")";adventureRows=[];photos.clear();closePhoto();renderExtra();}}finally{if(scope===adventureScope&&seq===adventureSeq)adventureBusy=false;}
}
setAdventureDay(adventureDay);renderExtra();

function setStatus(error,prefix=""){msg("roomMessage",prefix+String(error?.message||error||"")); }
async function loadItems(){
 if(!room)return;const rid=room.id,seq=++loadSeq;
 const {data,error}=await sb.from("disney_items").select("*").eq("room_id",rid).order("created_at");
 if(seq!==loadSeq||room?.id!==rid)return;
 if(error){setStatus(error,"リスト取得エラー: ");return;}
 items=data||[];render();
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
 show("roomInfo",true);show("planner",true);msg("inviteCode",room.invite_code);msg("roomMessage","ルームに接続しました。次回もこのルームを自動で開きます。");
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
 show("roomInfo",false);show("planner",false);show("appPanel",false);show("authPanel",true);showRoomRetry(false);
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
$("itemType").onchange=()=>{selection=null;refreshPreview();};$("itemName").oninput=()=>{selection=null;refreshPreview();};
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
async function toggleItem(item,done){try{const{error}=await sb.from("disney_items").update({done}).eq("room_id",room.id).eq("id",item.id);if(error)throw error;await loadItems();}catch(e){setStatus(e);render();}}
async function deleteItem(item){if(!confirm("この項目を削除しますか？"))return;try{const{error}=await sb.from("disney_items").delete().eq("room_id",room.id).eq("id",item.id);if(error)throw error;await loadItems();}catch(e){setStatus(e);}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(room){loadItems();loadAdventure();}else if(user&&!roomLookup)restoreRoom(user.id,authEpoch);}});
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
