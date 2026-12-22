// Snow Mountain Train: three locks — keypad drawer, 220V dial, brass key.
const $=id=>document.getElementById(id),msg=t=>$("msg").textContent=t;
let drawerOpen=false,power=false,hasKey=false,hasFuse=false,selected=null,volts=[0,60,120,180,220,260],vi=0,sec=0,timer=setInterval(()=>{sec++;$("timer").textContent=String(sec/60|0).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")},1000);
function beep(f=660){try{const c=new(window.AudioContext||webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.25);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.25)}catch(e){}}
function give(slot,icon,name){const s=$(slot);s.textContent=icon;s.classList.add("full");s.title=name;s.onclick=()=>{document.querySelectorAll(".slot").forEach(x=>x.classList.remove("sel"));s.classList.add("sel");selected=name;msg("已选中「"+name+"」，去点你想用的地方。")}}
$("winHot").onclick=()=>msg("窗外是连绵雪山，火车正贴着山腰跑。玻璃上结了一层薄霜——出不去，得走门。");
$("poster").onclick=()=>{beep(520);msg("时刻表上，松涛站 08:16 被红笔重重圈住。四个数字……会不会就是抽屉密码？")};
$("clock").onclick=()=>msg("挂钟停在 7:24，秒针一动不动。停电了——配电箱在右边墙上。");
$("lamp").onclick=()=>msg(power?"台灯亮着，暖黄的光落在桌面上。":"台灯不亮。先恢复供电：去转配电箱的旋钮，调到 220V。");
// keypad
let code="";
for(const k of "123456789C0⌫"){const b=document.createElement("button");b.textContent=k;b.onclick=()=>{beep(700);
 if(k==="C")code="";else if(k==="⌫")code=code.slice(0,-1);else if(code.length<4)code+=k;
 $("code").textContent=(code+"____").slice(0,4);
 if(code.length===4){if(code==="0816"){drawerOpen=true;$("pad").style.display="none";$("drawer").classList.add("open");$("drawer").innerHTML="🗄️ 抽屉开了<br><small>里面有东西，点我拿</small>";beep(880);msg("咔哒——密码对了！抽屉弹开一条缝，里面有黄铜钥匙和一根保险丝。点抽屉拿出来。")}
 else{beep(220);msg("密码不对，锁芯纹丝不动。再看看墙上的线索。");code="";$("code").textContent="____"}}};
 $("keys").appendChild(b)}
$("padClose").onclick=()=>$("pad").style.display="none";
$("drawer").onclick=()=>{if(!drawerOpen){$("pad").style.display="grid";return}
 if(!hasKey){hasKey=true;hasFuse=true;give("slot0","🗝️","黄铜钥匙");give("slot1","🔌","保险丝");beep(990);msg("拿到黄铜钥匙和保险丝！但门锁是电控的——没电，钥匙也转不动。先去配电箱把电压调到 220V。")}
 else msg("抽屉空了，只剩一张旧车票：雪山站，单程。")};
$("fusebox").onclick=()=>{if(power){msg("配电箱嗡嗡作响，220V 稳稳的。");return}
 if(!hasFuse){msg("配电箱缺一根保险丝，旋钮转了也通不了电。保险丝应该在抽屉里。");return}
 vi=(vi+1)%volts.length;$("dial").style.transform="rotate("+(vi*55-110)+"deg)";$("volt").textContent="电压 "+volts[vi]+"V · 目标 220V";beep(400+vi*80);
 if(volts[vi]===220){power=true;$("lamp").classList.remove("off");beep(1040);msg("啪！台灯亮了，车厢恢复供电。现在选中黄铜钥匙，去开门！")}
 else if(volts[vi]>220)msg("电压过高，灯泡滋滋响——赶紧再转一格降下来！");
 else msg("电压还不够，灯只是闪了一下。继续转。")};
$("door").onclick=()=>{if(!power){msg("门锁的指示灯是灭的，电控锁没电。先恢复供电，再用钥匙。");return}
 if(selected!=="黄铜钥匙"){msg(hasKey?"门锁亮着绿灯。先在物品栏点选黄铜钥匙，再点门。":"门锁亮着绿灯，但你还没有钥匙。钥匙在抽屉里。");return}
 clearInterval(timer);beep(880);setTimeout(()=>beep(1174),200);
 $("winText").textContent="用时 "+$("timer").textContent+"，三把锁全开：密码抽屉、220V 配电、黄铜钥匙。";
 $("win").style.display="grid"};
$("hintBtn").onclick=()=>msg(!drawerOpen?"提示：时刻表上红笔圈住的 08:16，就是抽屉密码。":!hasKey?"提示：点开着的抽屉，拿钥匙和保险丝。":!power?"提示：点配电箱转旋钮，一格一格调到 220V。":"提示：点选物品栏的黄铜钥匙，再点右边的门。");
$("resetBtn").onclick=()=>location.reload();

// Keyboard play: digits feed the keypad while it is open, H asks for a
// hint, R restarts, and Enter on the door tries the selected key.
document.addEventListener("keydown", (e) => {
  const padOpen = $("pad").style.display === "grid";
  if (padOpen && /^[0-9]$/.test(e.key)) {
    [...document.querySelectorAll("#keys button")].find((b) => b.textContent === e.key)?.click();
  } else if (padOpen && e.key === "Backspace") {
    [...document.querySelectorAll("#keys button")].find((b) => b.textContent === "⌫")?.click();
  } else if (padOpen && e.key === "Escape") {
    $("pad").style.display = "none";
  } else if (e.key === "h" || e.key === "H") {
    $("hintBtn").click();
  } else if (e.key === "r" || e.key === "R") {
    $("resetBtn").click();
  }
});

