const $=s=>document.querySelector(s);
const dbKey='jcc_saved_v1';
let saved=JSON.parse(localStorage.getItem(dbKey)||'[]');
let reviewIndex=0;
const library=[
 {keys:['미친듯이','미친 듯이','엄청 바쁘','정말 바쁘','바쁘다'],title:'미친 듯이 바쁘다',jp:'めちゃくちゃ忙しい',romaji:'mechakucha isogashii',meaning:'엄청 바쁘다. 친한 사이의 일상 회화에서 자연스럽게 쓰는 표현입니다.',formal:'非常に多忙です',formalMeaning:'매우 바쁩니다. 격식 있는 보고나 문서에 적합합니다.',examples:[['今日はめちゃくちゃ忙しいです。','오늘은 정말 바쁩니다.'],['最近、仕事が忙しくて大変です。','요즘 일이 바빠서 힘듭니다.']],tip:'めちゃくちゃ는 강한 정도를 나타내는 구어체입니다. 거래처나 상사에게는 非常に忙しいです 또는 業務が立て込んでおります가 더 적절합니다.'},
 {keys:['가래','목에 가래','가래가 낀'],title:'목에 가래가 끼다',jp:'喉に痰が絡む',romaji:'nodo ni tan ga karamu',meaning:'목에 가래가 걸리거나 끼어 있는 느낌을 표현합니다.',formal:'喉に痰が絡んでいます',formalMeaning:'목에 가래가 끼어 있습니다.',examples:[['喉に痰が絡んで、声が出しにくいです。','목에 가래가 끼어서 목소리를 내기 어렵습니다.'],['痰が絡む感じがします。','가래가 낀 느낌이 듭니다.']],tip:'痰(たん)은 가래, 絡む(からむ)는 얽히거나 걸리다는 뜻입니다.'},
 {keys:['하고 싶어 하','타가루','たがる'],title:'~하고 싶어 하다',jp:'～たがる',romaji:'~tagaru',meaning:'다른 사람이 무엇인가를 하고 싶어 하는 모습을 말할 때 사용합니다. 본인의 희망에는 보통 ～たい를 씁니다.',formal:'～たがっています',formalMeaning:'~하고 싶어 하고 있습니다. 제3자의 상태를 정중하게 설명할 때 쓸 수 있습니다.',examples:[['子どもが外で遊びたがっています。','아이가 밖에서 놀고 싶어 합니다.'],['彼は日本へ行きたがっています。','그는 일본에 가고 싶어 합니다.']],tip:'～たい는 내가 하고 싶은 것, ～たがる는 다른 사람이 하고 싶어 하는 모습을 관찰해 말할 때가 기본입니다.'},
 {keys:['확인 후','다시 연락','연락드리겠습니다','확인하고 연락'],title:'확인 후 다시 연락드리겠습니다',jp:'確認のうえ、改めてご連絡いたします。',romaji:'kakunin no ue, aratamete go-renraku itashimasu',meaning:'거래처나 상사에게 쓰기 좋은 정중한 비즈니스 표현입니다.',formal:'確認次第、改めてご連絡いたします。',formalMeaning:'확인되는 대로 다시 연락드리겠습니다.',examples:[['社内で確認のうえ、改めてご連絡いたします。','사내에서 확인한 후 다시 연락드리겠습니다.'],['詳細を確認次第、ご連絡申し上げます。','상세 내용을 확인하는 대로 연락드리겠습니다.']],tip:'いたします는 する의 겸양어입니다. 상대방에게 정중하게 전달할 때 적합합니다.'}
];
function findEntry(q){const s=q.toLowerCase();return library.find(x=>x.keys.some(k=>s.includes(k.toLowerCase())));}
function speak(text){if(!('speechSynthesis'in window)){alert('이 브라우저에서는 음성 재생을 지원하지 않습니다.');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=.88;speechSynthesis.speak(u);}
function renderAnswer(e){
 const area=$('#answerArea');area.classList.remove('hidden');
 area.innerHTML=`<div class="answer-top"><strong>추천 표현 분석</strong><span class="pill">실전 일본어</span></div>
 <div class="answer-block"><h3>가장 자연스러운 표현</h3><div class="jp">${e.jp}</div><div class="romaji">${e.romaji}</div><div class="meaning">${e.meaning}</div><div class="small-actions"><button class="secondary" id="speakMain">▶ 발음 듣기</button><button class="secondary" id="copyMain">복사</button></div></div>
 <div class="answer-block"><h3>정중한 표현 / 비즈니스</h3><div class="jp">${e.formal}</div><div class="meaning">${e.formalMeaning}</div><button class="text-btn" id="speakFormal">▶ 발음 듣기</button></div>
 <div class="answer-block"><h3>실전 예문</h3>${e.examples.map(x=>`<div class="example"><div class="jp">${x[0]}</div><div class="meaning">${x[1]}</div><button class="text-btn speak-example" data-text="${x[0]}">▶ 듣기</button></div>`).join('')}</div>
 <div class="answer-block"><h3>사용할 때 주의할 점</h3><div class="meaning">${e.tip}</div></div>
 <div class="small-actions"><button class="primary" id="savePhrase">＋ 표현 저장</button></div>`;
 $('#speakMain').onclick=()=>speak(e.jp);$('#speakFormal').onclick=()=>speak(e.formal);
 $('#copyMain').onclick=async()=>{await navigator.clipboard?.writeText(e.jp);$('#copyMain').textContent='복사 완료';};
 document.querySelectorAll('.speak-example').forEach(b=>b.onclick=()=>speak(b.dataset.text));
 $('#savePhrase').onclick=()=>save(e);
}
function save(e){if(saved.some(x=>x.jp===e.jp)){alert('이미 저장된 표현입니다.');return;}saved.unshift({...e,id:Date.now()});persist();$('#savePhrase').textContent='저장 완료';}
function persist(){localStorage.setItem(dbKey,JSON.stringify(saved));$('#savedCount').textContent=saved.length;$('#savedPill').textContent=saved.length+'개 저장';renderSaved();renderReview();}
function renderSaved(){const el=$('#savedList');if(!saved.length){el.className='stack empty';el.innerHTML='아직 저장한 표현이 없습니다.<br>질문 결과에서 ‘표현 저장’을 눌러보세요.';return;}el.className='stack';el.innerHTML=saved.map(x=>`<article class="saved-item"><div class="jp">${x.jp}</div><div class="meaning">${x.meaning}</div><div class="saved-meta"><button class="text-btn play-saved" data-id="${x.id}">▶ 발음 듣기</button><button class="delete-btn" data-id="${x.id}">삭제</button></div></article>`).join('');document.querySelectorAll('.play-saved').forEach(b=>b.onclick=()=>speak(saved.find(x=>x.id==b.dataset.id).jp));document.querySelectorAll('.delete-btn').forEach(b=>b.onclick=()=>{saved=saved.filter(x=>x.id!=b.dataset.id);persist();});}
function renderReview(){const q=$('.review-question'),a=$('#reviewAnswer'),show=$('#showAnswer'),next=$('#nextReview');if(!saved.length){q.textContent='먼저 표현 사전에 표현을 저장해 주세요.';a.classList.add('hidden');show.disabled=next.disabled=true;return;}reviewIndex=reviewIndex%saved.length;const e=saved[reviewIndex];q.textContent='다음 한국어 의미에 해당하는 일본어 표현은?\\n'+e.title;a.innerHTML=`<div class="jp">${e.jp}</div><div class="meaning">${e.meaning}</div><button class="text-btn" id="reviewSpeak">▶ 발음 듣기</button>`;a.classList.add('hidden');show.disabled=next.disabled=false;show.onclick=()=>a.classList.remove('hidden');next.onclick=()=>{reviewIndex=(reviewIndex+1)%saved.length;renderReview();};}
$('#answerBtn').onclick=()=>{const q=$('#question').value.trim();if(!q){$('#question').focus();return;}const e=findEntry(q);if(e){renderAnswer(e);}else{$('#answerArea').classList.remove('hidden');$('#answerArea').innerHTML=`<div class="answer-block"><h3>아직 내장 예문에 없는 질문입니다.</h3><p class="meaning">현재 무료 버전은 자주 쓰는 표현 중심으로 작동합니다. 아래 질문을 복사해 ChatGPT에 붙여 넣으면 동일한 답변 형식으로 분석할 수 있습니다.</p><button class="primary" id="copyPrompt">AI 질문 복사하기</button></div>`;$('#copyPrompt').onclick=async()=>{const p=`일본어 선생님 역할을 해줘. 다음 한국어 질문을 분석해줘: ${q}\\n답변은 자연스러운 일본어, 한국어 발음, 의미와 뉘앙스, 일상 표현과 비즈니스 경어 비교, 실전 예문 3개, 사용상 주의점 순서로 정리해줘.`;await navigator.clipboard?.writeText(p);$('#copyPrompt').textContent='복사 완료';};}};
document.querySelectorAll('.quick').forEach(b=>b.onclick=()=>{$('#question').value=b.dataset.prompt;$('#answerBtn').click();});
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));['ask','saved','review'].forEach(t=>$('#'+t+'Panel').classList.toggle('hidden',t!==b.dataset.tab));});
$('#installHint').onclick=()=>$('#installDialog').showModal();$('#closeDialog').onclick=()=>$('#installDialog').close();
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
persist();