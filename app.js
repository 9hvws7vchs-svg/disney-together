/* Disney Together - Map v3: session and room restore. Existing Supabase schema; no migration required. */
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
  const del=el("button","delete","✕");del.type="button";del.setAttribute("aria-label",x.name+"を削除");del.onclick=()=>deleteItem(x);card.append(check,info,del);list.append(card);
 });
 renderMap();
}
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
 room=r;rememberRoomId(user.id,r.id);showRoomRetry(false);$("joinCode").value="";
 items=[];focusId=null;focusArea=null;
 show("roomInfo",true);show("planner",true);msg("inviteCode",room.invite_code);msg("roomMessage","ルームに接続しました。次回もこのルームを自動で開きます。");
 const rid=room.id;
 channel=sb.channel("room-"+rid+"-"+Date.now()).on("postgres_changes",{event:"*",schema:"public",table:"disney_items",filter:"room_id=eq."+rid},()=>{if(room?.id===rid)loadItems();}).subscribe(status=>{
 if(room?.id===rid){msg("syncState",status==="SUBSCRIBED"?"● リアルタイム共有中":"● 自動再取得で同期中");if(status==="SUBSCRIBED")loadItems();}
 });
 // Periodic authenticated reads also sync deletion and keep the list usable if Realtime is disabled.
 refreshTimer=setInterval(()=>{if(room?.id===rid&&!document.hidden)loadItems();},15000);
 await loadItems();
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
 authEpoch++;loadSeq++;roomLookup=null;signedInId=null;user=null;room=null;items=[];focusId=null;focusArea=null;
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
document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(room)loadItems();else if(user&&!roomLookup)restoreRoom(user.id,authEpoch);}});
window.addEventListener("online",()=>{if(room)loadItems();else if(user&&!roomLookup)restoreRoom(user.id,authEpoch);});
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
