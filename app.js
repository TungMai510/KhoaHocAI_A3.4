'use strict';
const $ = id => document.getElementById(id);
const page = document.body.dataset.page;
const moodle = window.Bai1Moodle;
// Standalone pupils enter these practice pages after the guided notebook.
const guided = new URLSearchParams(location.search).get('flow') === 'lesson1';
if (guided && !moodle) {
  const onward = $('explore-next') || $('challenge-next');
  if (onward) {
    const url = new URL(onward.href);
    url.searchParams.set('flow', 'lesson1');
    onward.href = url.href;
  }
}
function feedback(id,text,correct=true){const el=$(id);el.hidden=false;el.textContent=text;el.className='feedback'+(correct?'':' wrong');if(correct&&window.AzotaEmbed?.active)el.classList.add('azota-success');}
function selected(container,button){document.querySelectorAll(`#${container} button`).forEach(b=>b.setAttribute('aria-pressed',String(b===button)));}
function bringIntoView(el){if(el.getBoundingClientRect().top<0||el.getBoundingClientRect().bottom>innerHeight)el.scrollIntoView({block:'nearest'});}

if(page==='explore'){
  const foods={apple:{source:'I like apples.',translation:'Tôi thích táo.',word:'apples'},banana:{source:'I like bananas.',translation:'Tôi thích chuối.',word:'bananas'},milk:{source:'I like milk.',translation:'Tôi thích sữa.',word:'milk'}};
  let food=null, translated=false;
  function clearTranslation(){translated=false;$('translation-panel').hidden=true;$('translation-result').textContent='';$('source-sentence').textContent='';$('translation-feedback').hidden=true;$('explore-next').hidden=true;document.querySelectorAll('[data-check]').forEach(b=>b.setAttribute('aria-pressed','false'));}
  document.querySelectorAll('[data-food]').forEach(b=>b.addEventListener('click',()=>{
    food=b.dataset.food;clearTranslation();selected('food-cards',b);$('try-translate').disabled=false;$('selected-sentence').textContent=`Em đã chọn: ${foods[food].source}`;
  }));
  $('try-translate').onclick=()=>{
    if(!food)return;translated=true;$('choose-stage').hidden=true;$('translation-panel').hidden=false;$('source-sentence').textContent=foods[food].source;$('translation-result').textContent=foods[food].translation;
    $('food-instruction').textContent='Chọn món khớp với bản dịch.';
    document.querySelector('[data-check]').focus({preventScroll:true});bringIntoView($('translation-panel'));
  };
  document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{
    if(!translated)return;selected('food-checks',b);const correct=b.dataset.check===food;
    feedback('translation-feedback',correct?'Em đưa câu tiếng Anh vào, AI gợi ý bản dịch, rồi em kiểm tra.':`Chưa khớp rồi! Đọc lại từ “${foods[food].word}” và bản dịch, rồi chọn món khác nhé.`,correct);
    $('explore-next').hidden=!correct;bringIntoView($('translation-feedback'));
  });
  $('change-food').onclick=()=>{
    clearTranslation();food=null;$('choose-stage').hidden=false;$('try-translate').disabled=true;$('selected-sentence').textContent='Em muốn thử câu nào?';$('food-instruction').innerHTML='Chọn một câu rồi bấm <strong>Thử dịch</strong>.';document.querySelectorAll('[data-food]').forEach(b=>{b.setAttribute('aria-pressed','false');});document.querySelector('[data-food]').focus({preventScroll:true});bringIntoView($('choose-stage'));
  };
}

if(page==='challenge'){
  let guess=null,clueFound=false,solved=false,viewer=null,canOpened=false;
  let cameraActive=false,mediaStream=null,handLandmarker=null,rafId=0;
  let cameraRequest=0,cameraStarting=false,grip=null,twoHand=null,lastFrameAt=0;
  let pointerMode=false, signSince=null, signLatched=false, liftGrip=null, holdUntil=0;
  let pointerPosition=null, hoverTarget=null, pointerArmed=false, palmScrollY=null;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const pointDistance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

  function fingerPose(hand){
    const wrist=hand[0];
    const palm=pointDistance(wrist,hand[9]);
    if(palm<.018)return null;
    function extended(base){
      const [joint,tip]=[hand[base+1],hand[base+3]];
      return pointDistance(tip,hand[base])>=.59*palm &&
        pointDistance(tip,wrist)>=pointDistance(joint,wrist)+.12*palm;
    }
    if(!extended(5))return null;
    if(!extended(9))return 'point';
    if(extended(13)||extended(17))return null;
    return pointDistance(hand[8],hand[12])>=.20*palm ? 'switch' : null;
  }

  function clearPointer(){
    palmScrollY=null;
    hoverTarget?.classList.remove('hand-hover');
    hoverTarget=null;
    pointerPosition=null;
    pointerArmed=false;
    $('answer-cursor').hidden=true;
  }

  function pointAt(tip,pinch){
    const closed=pinch.amount<.34;
    const open=pinch.amount>.55;
    if(closed){
      if(pointerArmed){
        pointerArmed=false;
        // The cursor stays on the target the pupil aimed at before pinching.
        hoverTarget?.click();
      }
      return;
    }
    if(!open)return;
    pointerArmed=true;
    const x=clamp((1-tip.x-.12)/.76,0,1)*(innerWidth-1);
    const y=clamp((tip.y-.12)/.76,0,1)*(innerHeight-1);
    pointerPosition=pointerPosition
      ? {x:pointerPosition.x+(x-pointerPosition.x)*.5,y:pointerPosition.y+(y-pointerPosition.y)*.5}
      : {x,y};
    const cursor=$('answer-cursor');
    cursor.hidden=false;
    cursor.style.left=pointerPosition.x+'px';
    cursor.style.top=pointerPosition.y+'px';
    const target=document.elementFromPoint(pointerPosition.x,pointerPosition.y)
      ?.closest('[data-verdict], [data-clue], [data-hotspot], #challenge-next');
    if(target!==hoverTarget){
      hoverTarget?.classList.remove('hand-hover');
      hoverTarget=target;
      hoverTarget?.classList.add('hand-hover');
    }
  }

  function isOpenPalm(hand){
    const wrist=hand[0];
    const palm=pointDistance(wrist,hand[9]);
    if(palm<.018)return false;
    const fingersOpen=[5,9,13,17].every(base=>
      pointDistance(hand[base+3],wrist)>pointDistance(hand[base+1],wrist)+.15*palm
    );
    const thumbOut=pointDistance(hand[4],hand[5])>.52*palm &&
      pointDistance(hand[4],hand[8])>.55*palm;
    return fingersOpen&&thumbOut&&pointDistance(hand[8],hand[20])>.69*palm;
  }

  function scrollWithPalm(hand){
    const previous=palmScrollY;
    clearPointer();
    const y=(hand[0].y+hand[5].y+hand[17].y)/3;
    if(previous===null){palmScrollY=y;return;}
    const movement=previous-y;
    if(Math.abs(movement)<.004){palmScrollY=previous;return;}
    palmScrollY=y;
    window.scrollBy(0,clamp(movement*innerHeight*2,-72,72));
  }

  function updateCameraMode(){
    $('camera-sign-guide').hidden=!cameraActive;

    $('camera-sign-guide').textContent=pointerMode
      ? 'Rê con trỏ bằng ngón trỏ. Chụm ngón cái và ngón trỏ để bấm. Mở hai ngón ra trước khi bấm lần nữa. Giơ ✌ để quay lại xoay.'
      : 'Giơ ✌ một lúc để bật con trỏ chọn đáp án.';
    if(cameraActive)feedback('camera-status',cameraHint());
  }
  function switchCameraMode(){
    if(!cameraActive)return;
    pointerMode=!pointerMode;
    clearPointer();
    updateCameraMode();

  }
  function stopCamera(msg=''){
    cameraRequest++;
    cameraStarting=false;cameraActive=false;grip=null;twoHand=null;lastFrameAt=0;
    pointerMode=false;signSince=null;signLatched=false;liftGrip=null;holdUntil=0;
    viewer?.setHandHold(false);
    if(rafId){cancelAnimationFrame(rafId);rafId=0;}
    clearPointer();
    updateCameraMode();
    $('camera-preview').hidden=true;
    $('camera-off-tip').hidden=false;
    const video=$('camera-video');
    if(video){try{video.pause();}catch(_){}video.srcObject=null;}
    if(mediaStream){try{mediaStream.getTracks().forEach(t=>t.stop());}catch(_){}mediaStream=null;}
    if(handLandmarker&&typeof handLandmarker.close==='function'){try{handLandmarker.close();}catch(_){}handLandmarker=null;}
    if($('camera-toggle-btn')){$('camera-toggle-btn').setAttribute('aria-expanded','false');$('camera-toggle-btn').hidden=false;$('camera-toggle-btn').disabled=false;}
    if($('camera-stop-btn'))$('camera-stop-btn').hidden=true;
    if(msg&&$('camera-status')){feedback('camera-status',msg);}
    else if($('camera-panel'))$('camera-panel').hidden=true;
  }
  async function loadHandLandmarker(){
    if(typeof window.__createHandLandmarker==='function')return await window.__createHandLandmarker();
    const vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs');
    const fileset=await vision.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm');
    const modelAssetPath='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
    try{return await vision.HandLandmarker.createFromOptions(fileset,{baseOptions:{modelAssetPath,delegate:'GPU'},runningMode:'VIDEO',numHands:2});}
    catch(_){return await vision.HandLandmarker.createFromOptions(fileset,{baseOptions:{modelAssetPath,delegate:'CPU'},runningMode:'VIDEO',numHands:2});}
  }
  function pinchInfo(hand){
    if(!hand?.[8])return null;
    const [wrist,thumb,tip,knuckle]=[hand[0],hand[4],hand[8],hand[9]];
    const palm=Math.hypot(wrist.x-knuckle.x,wrist.y-knuckle.y);
    return {x:1-(thumb.x+tip.x)/2,y:(thumb.y+tip.y)/2,
      amount:Math.hypot(thumb.x-tip.x,thumb.y-tip.y)/Math.max(palm,.025)};
  }
  function cameraHint(){
    if(pointerMode)return 'Đang dùng con trỏ để chọn đáp án.';
    if(viewer?.mode==='3d')return 'Chụm ngón cái và ngón trỏ rồi kéo để xoay. Chụm cả hai tay rồi xoay vòng để lật vật chứng.';
    return 'Em có thể chạm vào các chi tiết dưới hình để khám phá.';
  }

  function foldedFingers(hand){
    const wrist=hand[0];
    const palm=pointDistance(wrist,hand[9]);
    return [5,9,13,17].filter(base=>
      pointDistance(hand[base+3],wrist)<pointDistance(hand[base+1],wrist)+.10*palm
    ).length;
  }

  function isHoldingFist(hand){
    const palm=pointDistance(hand[0],hand[9]);
    return palm>.018 && foldedFingers(hand)>=3 &&
      pointDistance(hand[8],hand[5])<.58*palm &&
      pointDistance(hand[8],hand[0])<pointDistance(hand[6],hand[0])+.015*palm;
  }

  function trackOpening(hands,pinches,now){
    if(!viewer||canOpened){liftGrip=null;return false;}
    if(hands?.length!==2){
      if(liftGrip&&now-liftGrip.lastSeen>180)liftGrip=null;
      return false;
    }
    const centers=hands.map(hand=>({x:1-hand[9].x,y:hand[9].y}));
    const folded=hands.map(foldedFingers);
    const limit=liftGrip ? .55 : .43;
    const candidates=[0,1].filter(i=>folded[i]>=3&&pinches[1-i]?.amount<limit);
    const fistIndex=candidates.sort((a,b)=>liftGrip
      ? pointDistance(centers[a],liftGrip.fist)-pointDistance(centers[b],liftGrip.fist)
      : folded[b]-folded[a] || pinches[1-a].amount-pinches[1-b].amount)[0];
    if(fistIndex===undefined){
      if(liftGrip&&now-liftGrip.lastSeen>180)liftGrip=null;
      return false;
    }
    const pulling=pinches[1-fistIndex];
    const fist=centers[fistIndex];
    const gap=pointDistance(fist,pulling);
    if(!liftGrip||now-liftGrip.lastSeen>180||pointDistance(fist,liftGrip.fist)>.12){
      liftGrip={fist,pulling,gap,lastSeen:now};
      return true;
    }
    liftGrip.lastSeen=now;
    if(gap<liftGrip.gap){
      liftGrip={fist,pulling,gap,lastSeen:now};
      return true;
    }
    const pullTravel=pointDistance(pulling,liftGrip.pulling);
    const fistTravel=pointDistance(fist,liftGrip.fist);
    if(gap-liftGrip.gap>=.065&&fistTravel<=Math.max(.025,pullTravel*.65))openCan();
    return true;
  }
  function processHandFrame(){
    if(!cameraActive||!handLandmarker)return;
    const video=$('camera-video');
    const now=performance.now();
    if(video&&video.readyState>=2&&now-lastFrameAt>=42){
      lastFrameAt=now;
      let res=null;try{res=handLandmarker.detectForVideo(video,now);}catch(_){}
      const lm=res?.landmarks;
      const cnv=$('camera-canvas');
      if(cnv){
        const ctx=cnv.getContext('2d');ctx.clearRect(0,0,cnv.width,cnv.height);
        for(const hand of lm||[]){
          if(!hand[8])continue;
          const tip=hand[8];
          ctx.beginPath();ctx.arc((1-tip.x)*cnv.width,tip.y*cnv.height,8,0,Math.PI*2);
          ctx.fillStyle='#ff6b35';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
        }
      }
      const first=pinchInfo(lm?.[0]),second=pinchInfo(lm?.[1]);
      const pose=lm?.length===1 ? fingerPose(lm[0]) : null;
      if(pose==='switch'){
        signSince ??= now;
        if(!signLatched&&now-signSince>=450){
          signLatched=true;
          switchCameraMode();
        }
      }else{
        signSince=null;
        if(pose!=='switch'&&lm?.length)signLatched=false;
      }
      if(pointerMode||pose==='switch'){
        grip=null;
        twoHand=null;
        liftGrip=null;
        holdUntil=0;
        viewer?.setHandHold(false);
        if(pointerMode&&pose!=='switch'&&lm?.length===1&&first){
          if(isOpenPalm(lm[0]))scrollWithPalm(lm[0]);
          else{
            palmScrollY=null;
            pointAt(lm[0][8],first);
          }
        }else clearPointer();
      }else{
        const limit=twoHand ? .58 : .44;
        if(lm?.some(isHoldingFist))holdUntil=now+160;
        const openingGesture=trackOpening(lm,[first,second],now);
        const hold=openingGesture||now<holdUntil;
        viewer?.setHandHold(hold);
        if(hold){
          grip=null;
          twoHand=null;
        }else if(viewer&&first?.amount<limit&&second?.amount<limit){
          const [left,right]=[first,second].sort((a,b)=>a.x-b.x);
          const dx=right.x-left.x,dy=right.y-left.y;
          const gap=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
          if(gap>.07){
            if(twoHand){
              viewer.zoomByHand(clamp(gap/twoHand.gap,.9,1.1));
              const delta=angle-twoHand.angle;
              const turn=Math.atan2(Math.sin(2*delta),Math.cos(2*delta))/2;
              if(Math.abs(turn)>.015)viewer.rollByHand(clamp(turn*2.2,-.28,.28));
            }
            twoHand={gap,angle};
          }else twoHand=null;
          grip=null;
        }else{
          twoHand=null;
          if(viewer?.mode==='3d'&&first?.amount<(grip ? .42 : .27)){
            if(grip){
              const dx=clamp((first.x-grip.x)*.45,-.04,.04);
              const dy=clamp((first.y-grip.y)*.45,-.04,.04);
              if(Math.abs(dx)+Math.abs(dy)>.0015){
                viewer.rotateByHand(dx*11,dy*8);
                grip.x+=dx;
                grip.y+=dy;
              }
            }else grip={x:first.x,y:first.y};
          }else grip=null;
        }
      }
    }
    if(cameraActive)rafId=requestAnimationFrame(processHandFrame);
  }
  async function startCamera(){
    if(cameraStarting||cameraActive)return;
    const panel=$('camera-panel');
    panel.hidden=false;
    if(!navigator.mediaDevices?.getUserMedia){
      feedback('camera-status','Camera chưa dùng được ở đây. Em có thể dùng các nút dưới vật chứng.',false);
      return;
    }
    const request=++cameraRequest;
    cameraStarting=true;
    $('camera-toggle-btn').disabled=true;
    $('camera-stop-btn').hidden=false;
    $('camera-off-tip').hidden=true;
    feedback('camera-status','Đang chuẩn bị camera…');
    try{
      const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});
      if(request!==cameraRequest){stream.getTracks().forEach(track=>track.stop());return;}
      mediaStream=stream;
      const video=$('camera-video');video.srcObject=stream;await video.play();
      if(request!==cameraRequest)return;
      const detector=await loadHandLandmarker();
      if(request!==cameraRequest){detector.close?.();return;}
      handLandmarker=detector;cameraStarting=false;cameraActive=true;
      $('camera-preview').hidden=false;

      $('camera-toggle-btn').setAttribute('aria-expanded','true');$('camera-toggle-btn').hidden=true;
      updateCameraMode();
      rafId=requestAnimationFrame(processHandFrame);
    }catch(_){
      if(request!==cameraRequest)return;
      stopCamera();panel.hidden=false;
      feedback('camera-status','Chưa bật được camera. Em có thể dùng các nút dưới vật chứng.',false);
    }
  }
  $('camera-toggle-btn')?.addEventListener('click',startCamera);
  $('camera-stop-btn')?.addEventListener('click',()=>stopCamera());

  document.querySelectorAll('[data-predict]').forEach(b=>b.onclick=()=>{
    guess=b.dataset.predict;selected('predictions',b);
    feedback('ai-feedback',`Em dự đoán: ${guess}. Cùng xem vật chứng để kiểm tra nhé.`);
    $('more-clue').hidden=false;bringIntoView($('more-clue'));
  });
  function clueSelected(clue){
    if(solved)return;
    if(clue==='tab'){
      clueFound=true;feedback('clue-feedback','Em đã thấy khoen kéo trên nắp. Hãy dựa vào chi tiết này để tự chọn Chai hay Lon.');$('verdict').hidden=false;
      updateCameraMode();
    }else{
      feedback('clue-feedback',clue==='body'?'Màu xanh và dáng thân chưa đủ để phân biệt. Em thử nhìn phần trên của vật chứng nhé!':'Đáy tròn có thể gặp ở nhiều đồ vật. Em thử nhìn phần trên nhé!',false);
    }
    if(!pointerMode)bringIntoView($('clue-feedback'));
  }
  $('more-clue').onclick=()=>{
    if(!guess)return;$('blur-stage').hidden=true;$('investigate-stage').hidden=false;$('case-instruction').textContent='Ảnh mờ dễ làm ta đoán nhầm. Hãy tìm manh mối trước khi kết luận.';
    // Module cung cấp sẵn cả WebGL và ảnh tương tác, không cần tải mạng.
    viewer=window.createEvidenceModel($('model-host'),clueSelected);
    $('investigate-stage').scrollIntoView({block:'start'});
  };
  function openCan(){
    if(!viewer||canOpened)return;
    canOpened=true;
    liftGrip=null;
    grip=null;
    twoHand=null;
    viewer.openTab();
    updateCameraMode();
  }
  function submitVerdict(choice){
    if(!viewer||!clueFound)return;
    if(choice==='Chai'){
      solved=false;
      $('case-solved').hidden=true;
      $('challenge-next').hidden=true;
      const message='Em chọn Chai. Nhìn kỹ phần nắp rồi thử lại nhé.';
      feedback('verdict-feedback',message,false);
      return;
    }
    solved=true;
    $('verdict-feedback').hidden=true;
    $('clue-feedback').hidden=true;
    $('case-solved').hidden=false;
    $('challenge-next').hidden=false;
    $('initial-guess').textContent=`Lúc đầu em đoán: ${guess}. ${guess==='Lon'?'Em giữ câu trả lời sau khi thấy khoen kéo.':'Em đổi kết luận sau khi thấy khoen kéo.'}`;
    $('case-instruction').textContent='Em đã nhận ra vật chứng nhờ khoen kéo.';
    bringIntoView($('case-solved'));
  }
  document.querySelectorAll('[data-verdict]').forEach(button=>button.onclick=()=>{
    selected('verdict',button);
    submitVerdict(button.dataset.verdict);
  });
  $('challenge-reset').onclick=()=>{
    stopCamera();
    viewer?.destroy();viewer=null;guess=null;clueFound=false;solved=false;
    canOpened=false;
    $('model-host').replaceChildren();delete $('model-host').dataset.view;
    $('blur-stage').hidden=false;$('investigate-stage').hidden=true;$('case-solved').hidden=true;$('challenge-next').hidden=true;$('ai-feedback').hidden=true;$('more-clue').hidden=true;$('clue-feedback').hidden=true;$('verdict').hidden=true;$('verdict-feedback').hidden=true;$('case-instruction').textContent='Nhìn ảnh mờ. Em đoán đây là chai hay lon?';
    document.querySelectorAll('[data-predict],[data-verdict]').forEach(b=>b.setAttribute('aria-pressed','false'));document.querySelector('[data-predict]').focus({preventScroll:true});bringIntoView($('blur-stage'));
  };
  window.addEventListener('pagehide',()=>{stopCamera();viewer?.destroy();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&(cameraActive||cameraStarting))stopCamera();});
}

if(page==='practice'){
  const quiz=[
    {q:'Mai nói một từ tiếng Anh. Ứng dụng có AI nghe và gợi ý cách phát âm. AI đang giúp Mai việc gì?',a:['Luyện phát âm tiếng Anh.','Tự học thay Mai mọi môn học.','Giúp Mai không cần luyện nói nữa.'],key:0,why:['AI nghe giọng nói và gợi ý phát âm để Mai luyện tập. Mai vẫn cần tự nói và kiểm tra.','Ứng dụng này hỗ trợ phát âm, không học mọi môn thay Mai.','AI chỉ hỗ trợ. Mai vẫn cần luyện nói để tiến bộ.'],scene:'🗣️',bubble:'Hello!',label:'Mai luyện nói'},
    {q:'AI gợi ý cây trong ảnh là cây xoài. Nam chưa chắc. Nam nên làm gì?',a:['Ghi ngay “cây xoài” vì AI luôn đúng.','Nhìn rõ lá, quả và hỏi người biết về cây để đối chiếu.','Chọn đại một tên cây khác.'],key:1,why:['AI có thể nhầm khi ảnh thiếu chi tiết. Nam cần kiểm tra trước khi dùng tên cây.','Quan sát lá, quả và hỏi người biết về cây giúp Nam kiểm tra gợi ý của AI.','Đoán một tên khác chưa phải là kiểm tra. Nam cần xem đặc điểm thật và đối chiếu.'],scene:'🌳',bubble:'Cây xoài?',label:'Nam kiểm tra ảnh'}
  ];
  if (guided && !moodle) {
    const finish = document.querySelector('#quiz-summary a');
    finish.href = 'index.html';
    finish.textContent = 'Về đầu bài';
  }
  let current=0,answers=Array(quiz.length).fill(null),completed=false;
  const videoIntro = $('quiz-video-intro');
  const scoreContent = $('quiz-score-content');
  function renderQuiz(focus=false){
    const d=quiz[current];$('quiz-count').textContent=`Tình huống ${current+1} / ${quiz.length}`;$('quiz-question').textContent=d.q;
    $('quiz-exhibit').innerHTML=`<span class="scene-emoji">${d.scene}</span><span class="exhibit-bubble">${d.bubble}</span><span class="exhibit-label">${d.label}</span>`;
    $('quiz-answers').replaceChildren();$('quiz-feedback').hidden=true;$('quiz-next').disabled=true;$('quiz-next').textContent=current===quiz.length-1?'Xem kết quả →':'Tình huống tiếp theo →';
    d.a.forEach((a,i)=>{const b=document.createElement('button');b.className='choice';b.textContent=a;b.setAttribute('aria-pressed','false');b.onclick=()=>{answers[current]=i;selected('quiz-answers',b);feedback('quiz-feedback',(i===d.key?'Đúng rồi! ':'Chưa đúng. ')+d.why[i],i===d.key);$('quiz-next').disabled=false;};$('quiz-answers').append(b);});
    if(focus){$('quiz-question').focus({preventScroll:true});bringIntoView($('practice'));}
  }
  function restart(){current=0;completed=false;answers.fill(null);$('practice').hidden=false;$('quiz-summary').hidden=true;location.hash='practice';renderQuiz(true);}
  $('quiz-next').onclick = () => {
    if (answers[current] === null) return;
    if (current < quiz.length - 1) {
      current++;
      renderQuiz(true);
      return;
    }

    completed = true;
    const score = answers.reduce((sum, answer, index) => sum + Number(answer === quiz[index].key), 0);
    $('score').textContent = 'Em đúng ' + score + ' / ' + quiz.length + ' tình huống.';
    route();
    scoreContent.hidden = true;
    videoIntro.hidden = false;
    videoIntro.querySelector('button').focus({ preventScroll: true });
    bringIntoView(videoIntro);
  };
  $('quiz-reset').onclick=restart;$('quiz-again').onclick=restart;
  function route(){const isQ1=location.hash==='#q1';$('q1').hidden=!isQ1;$('practice-heading').hidden=isQ1||completed;$('practice').hidden=isQ1||completed;$('quiz-summary').hidden=isQ1||!completed;}
  window.addEventListener('hashchange',route);renderQuiz();route();
  $('copy').onclick=async()=>{
    $('manual-copy').hidden=true;
    const study=$('study').value.trim(),life=$('life').value.trim();
    if(!study||!life){feedback('copy-status','Em hãy viết đủ cả hai ví dụ, mỗi ví dụ có ứng dụng AI và việc AI hỗ trợ.',false);(!study?$('study'):$('life')).focus();return;}
    const text = moodle
      ? `${moodle.examplesTitle}\nKhi em học bài: ${study}\nTrong cuộc sống: ${life}`
      : `Q1 – Ứng dụng AI quanh em\n1. Trong học tập: ${study}\n2. Trong đời sống: ${life}`;
    try {
      await navigator.clipboard.writeText(text);
      feedback('copy-status', moodle
        ? 'Đã sao chép! Mở bài nộp trên Moodle rồi dán câu trả lời của em.'
        : 'Đã sao chép! Em hãy mở Azota, vào bài Q1, dán câu trả lời và nộp bài.');
    } catch {
      feedback('copy-status', moodle
        ? 'Sao chép phần đã chọn bên dưới rồi dán vào bài nộp trên Moodle.'
        : 'Trình duyệt chưa cho phép sao chép tự động. Em hãy sao chép nội dung đã chọn bên dưới, rồi dán vào Q1 trên Azota.', false);
      $('copy-output').value=text;$('manual-copy').hidden=false;$('copy-output').focus();$('copy-output').select();
    }
  };
}
