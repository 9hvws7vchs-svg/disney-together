(() => {
  const cfg = window.DISNEY_CONFIG || {};
  const configured = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-PROJECT") &&
    cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE");
  const $ = id => document.getElementById(id);
  const sample = [
    {park:"ランド",type:"アトラクション",name:"美女と野獣『魔法のものがたり』",place:"ファンタジーランド",priority:true},
    {park:"ランド",type:"アトラクション",name:"プーさんのハニーハント",place:"ファンタジーランド",priority:false},
    {park:"ランド",type:"フード",name:"ミッキーワッフル",place:"グレートアメリカン・ワッフルカンパニー",priority:true},
    {park:"ランド",type:"スポット",name:"シンデレラ城",place:"ファンタジーランド",priority:false},
    {park:"シー",type:"アトラクション",name:"ソアリン",place:"メディテレーニアンハーバー",priority:true},
    {park:"シー",type:"アトラクション",name:"センター・オブ・ジ・アース",place:"ミステリアスアイランド",priority:false},
    {park:"シー",type:"フード",name:"ギョウザドッグ",place:"ノーチラスギャレー",priority:true},
    {park:"シー",type:"スポット",name:"ファンタジースプリングス",place:"ファンタジースプリングス",priority:false}
  ];
  let sb=null,user=null,room=null,items=[],park="ランド",filter="すべて",priorityOnly=false,channel=null;
  const setMsg=(id,msg)=>$(id).textContent=msg;
  const show=(id,on)=>$(id).hidden=!on;
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});

  if(!configured){
    $("authMessage").textContent="まず README の手順で Supabase を設定してください。設定前は共有機能を使えません。";
    $("signupBtn").disabled=$("loginBtn").disabled=true;
  } else {
    sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
    sb.auth.getSession().then(({data})=>{if(data.session) onSignedIn(data.session.user);});
    sb.auth.onAuthStateChange((_event,session)=>{if(session) onSignedIn(session.user);});
  }
  async function onSignedIn(u){
    user=u; $("userLabel").textContent=u.email||u.id.slice(0,8);
    show("authPanel",false);show("appPanel",true);
    await findRoom();
  }
  $("signupBtn").onclick=async()=>{
    const {error}=await sb.auth.signUp({email:$("email").value.trim(),password:$("password").value});
    setMsg("authMessage",error?error.message:"確認メールを送信しました。メール内のリンクを開いてからログインしてください。");
  };
  $("loginBtn").onclick=async()=>{
    const {error}=await sb.auth.signInWithPassword({email:$("email").value.trim(),password:$("password").value});
    setMsg("authMessage",error?error.message:"ログインしました。");
  };
  $("logoutBtn").onclick=async()=>{if(channel) await sb.removeChannel(channel);await sb.auth.signOut();location.reload();};
  async function findRoom(){
    const {data,error}=await sb.from("room_members").select("room_id, rooms(id, invite_code)").eq("user_id",user.id).limit(1).maybeSingle();
    if(error){setMsg("roomMessage","DB設定を確認してください: "+error.message);return;}
    if(data?.rooms){room=data.rooms;await loadItems();activateRoom();}
  }
  $("createRoomBtn").onclick=async()=>{
    const {data,error}=await sb.rpc("create_disney_room");
    if(error){setMsg("roomMessage",error.message);return;}
    room=data;await loadItems();activateRoom();
  };
  $("joinRoomBtn").onclick=async()=>{
    const code=$("joinCode").value.trim().toUpperCase();
    const {data,error}=await sb.rpc("join_disney_room",{p_invite_code:code});
    if(error){setMsg("roomMessage",error.message);return;}
    room=data;await loadItems();activateRoom();
  };
  function activateRoom(){
    show("roomInfo",true);show("planner",true);$("inviteCode").textContent=room.invite_code;
    setMsg("roomMessage","ルームに接続しました。招待コードを彼氏に共有してね。");
    if(channel) sb.removeChannel(channel);
    channel=sb.channel("room-"+room.id).on("postgres_changes",{event:"*",schema:"public",table:"disney_items",filter:"room_id=eq."+room.id},()=>loadItems()).subscribe();
  }
  $("copyCodeBtn").onclick=async()=>{await navigator.clipboard.writeText(room.invite_code);setMsg("roomMessage","招待コードをコピーしました！");};
  async function loadItems(){
    const {data,error}=await sb.from("disney_items").select("*").eq("room_id",room.id).order("created_at");
    if(error){setMsg("roomMessage",error.message);return;}
    items=data||[];render();
  }
  document.querySelectorAll(".park-tab").forEach(b=>b.onclick=()=>{park=b.dataset.park;document.querySelectorAll(".park-tab").forEach(x=>x.classList.toggle("active",x===b));render();});
  document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
  $("priorityOnly").onchange=e=>{priorityOnly=e.target.checked;render();};
  $("showAddBtn").onclick=()=>show("addForm", $("addForm").hidden);
  $("addForm").onsubmit=async e=>{
    e.preventDefault();
    const payload={room_id:room.id,park,type:$("itemType").value,name:$("itemName").value.trim(),place:$("itemPlace").value.trim(),priority:$("itemPriority").checked,done:false,created_by:user.id};
    const {error}=await sb.from("disney_items").insert(payload);
    if(error){setMsg("roomMessage",error.message);return;}
    $("addForm").reset();show("addForm",false);await loadItems();
  };
  async function toggleItem(item,done){
    const {error}=await sb.from("disney_items").update({done}).eq("id",item.id);
    if(error)setMsg("roomMessage",error.message);else await loadItems();
  }
  async function deleteItem(item){
    if(!confirm("この項目を削除しますか？"))return;
    const {error}=await sb.from("disney_items").delete().eq("id",item.id);
    if(error)setMsg("roomMessage",error.message);else await loadItems();
  }
  function render(){
    const all=items.filter(x=>x.park===park),done=all.filter(x=>x.done).length,pct=all.length?Math.round(done/all.length*100):0;
    $("progressPercent").textContent=pct+"%";$("progressBar").style.width=pct+"%";$("progressText").textContent=`${done} 件クリア / 全 ${all.length} 件`;
    const count=(type)=>{const a=all.filter(x=>x.type===type);return `${a.filter(x=>x.done).length}/${a.length}`;};
    $("foodCount").textContent=count("フード");$("rideCount").textContent=count("アトラクション");$("spotCount").textContent=count("スポット");
    const shown=all.filter(x=>(filter==="すべて"||x.type===filter)&&(!priorityOnly||x.priority));
    $("itemsList").innerHTML=shown.length?shown.map(x=>`<div class="item ${x.done?"done":""}">
      <input type="checkbox" aria-label="達成" data-check="${x.id}" ${x.done?"checked":""}>
      <div><div class="item-title">${esc(x.name)}</div><span class="tag">${esc(x.type)}</span>${x.priority?'<span class="tag gold">⭐ 絶対行きたい</span>':""}<div class="item-meta">📍 ${esc(x.place||"場所未設定")}</div>${x.done?'<div class="item-meta">✓ 達成！素敵な思い出が増えたね ♡</div>':""}</div>
      <button class="delete" aria-label="削除" data-delete="${x.id}">✕</button></div>`).join(""):'<div class="empty">✨ まだリストが空っぽ！<br>行きたい場所を追加してね。</div>';
    $("itemsList").querySelectorAll("[data-check]").forEach(el=>el.onchange=()=>{const item=items.find(x=>x.id===el.dataset.check);if(item)toggleItem(item,el.checked);});
    $("itemsList").querySelectorAll("[data-delete]").forEach(el=>el.onclick=()=>{const item=items.find(x=>x.id===el.dataset.delete);if(item)deleteItem(item);});
  }
})();