
const profile = {
  name: {en: "Seoyun Lim", ko: "임서윤"},
  initials: "SL",
  photo: "", // 예: "profile.jpg" (이 파일과 같은 폴더에 넣기)
  role: {en:"Personal academic homepage", ko:"개인 학술 홈페이지"},
  affiliation: {en:"", ko:""},
  location: "",
  email: "im.seoyune@gmail.com",
  github: "https://github.com/limseoyun", 
  cv: "", // 예: "cv.pdf"
  scholar: "", 
  lab: "", // 본인 소속 연구실인 경우에만 주소를 입력하세요.
  bio: {
    en:"Welcome to my personal homepage. This site is a place to share academic interests, projects, publications, and updates.",
    ko:"안녕하세요. 개인 홈페이지에 오신 것을 환영합니다. 학술적 관심 분야, 프로젝트, 논문 및 새로운 소식을 기록하는 공간입니다."
  },
  
  // Research interests
  researchExamples: false,
  interests: [
    {
      title: { en: "Cryptography", ko: "암호학" },
      text: {
        en: "The study of encryption algorithms, cryptographic protocols, and secure communication.",
        ko: "암호 알고리즘과 암호 프로토콜 및 안전한 통신 기술 연구."
      }
    },
    {
      title: { en: "Digital Forensics", ko: "디지털 포렌식" },
      text: {
        en: "The investigation and analysis of digital evidence to identify security incidents and cybercrimes.",
        ko: "디지털 증거를 수집하고 분석하여 보안 사고와 사이버 범죄를 조사하는 기술 연구."
      }
    },
    {
      title: { en: "Reverse Engineering", ko: "리버스 엔지니어링" },
      text: {
        en: "The analysis of software and systems to understand their internal structures and behaviors.",
        ko: "소프트웨어와 시스템의 내부 구조 및 동작 원리를 분석하는 기술 연구."
      }
    }
  ],
   
  // 항목 추가 예시:
  // {date:"2026 – Present",title:{en:"Degree / University",ko:"학위 / 대학교"},text:{en:"Department",ko:"학과"},links:[]},
  education: [
  {
    date: "Present",
    title: {
      en: "Kwangwoon University",
      ko: "광운대학교"
    },
    text: {
      en: "Undergraduate Student",
      ko: "학부 재학 중"
    },
    links: []
  }
],
  // {date:"2026",title:{en:"Paper title",ko:"논문 제목"},text:{en:"Authors · Journal / Conference",ko:"저자 · 학술지 / 학술대회"},links:[{label:"DOI",url:"https://doi.org/..."}]},
  publications: [],
  // {date:"2026",title:{en:"Project title",ko:"프로젝트 이름"},text:{en:"Project description",ko:"프로젝트 설명"},links:[{label:"GitHub",url:"https://github.com/..."}]},
  projects: [],
  // {date:"2026.12",title:{en:"News title",ko:"소식 제목"},text:{en:"Details",ko:"자세한 내용"},links:[]},
  news: [
  {
    date: "2026.01",
    title: {
      en: "Joined CNCS as an Undergraduate Researcher",
      ko: "CNCS 학부연구생 활동 시작"
    },
    text: {
      en: "",
      ko: ""
    },
    links: []
  }
]
};
const strings = {
  en:{eyebrow:"Personal homepage",hello:"Hello, I’m",about:"About",research:"Research interests",education:"Education & experience",publications:"Publications",projects:"Projects",news:"News",contact:"Contact",researchNav:"Research",educationNav:"Education",publicationsNav:"Publications",projectsNav:"Projects",newsNav:"News",contactNav:"Contact",researchSample:"Suggested research topics — examples to customize.",emptyEducation:"Education and experience will be added here.",emptyPublications:"Publications will be listed here.",emptyProjects:"Projects will be listed here.",emptyNews:"Updates will be posted here.",contactEmpty:"Contact details will be added here.",contactReady:"Feel free to get in touch using the links below.",top:"Back to top ↑",cv:"Download CV",lab:"Research lab",scholar:"Google Scholar"},
  ko:{eyebrow:"개인 홈페이지",hello:"안녕하세요,",about:"소개",research:"연구 관심 분야",education:"학력 및 경력",publications:"논문",projects:"프로젝트",news:"소식",contact:"연락처",researchNav:"연구",educationNav:"학력",publicationsNav:"논문",projectsNav:"프로젝트",newsNav:"소식",contactNav:"연락처",researchSample:"참고 연구실을 바탕으로 구성한 연구 주제 예시입니다.",emptyEducation:"학력 및 경력을 추가할 예정입니다.",emptyPublications:"논문 정보를 추가할 예정입니다.",emptyProjects:"프로젝트 정보를 추가할 예정입니다.",emptyNews:"새로운 소식을 기록할 예정입니다.",contactEmpty:"연락처 정보를 추가할 예정입니다.",contactReady:"아래 링크를 통해 연락하실 수 있습니다.",top:"맨 위로 ↑",cv:"이력서 다운로드",lab:"소속 연구실",scholar:"Google Scholar"}
};
const $ = id => document.getElementById(id);
let lang="en";
function tr(v){return typeof v==="object"&&v!==null ? (v[lang]||v.en||v.ko||"") : (v||"")}
function el(tag,cls,text){const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x}
function link(label,href,cls){const x=el("a",cls,label);x.href=href;if(/^https?:/i.test(href)){x.target="_blank";x.rel="noopener noreferrer"}return x}
function render(){
  const t=strings[lang], name=tr(profile.name), other=profile.name[lang==="en"?"ko":"en"];
  document.documentElement.lang=lang;document.title=name+" | "+(lang==="en"?"Academic Homepage":"개인 홈페이지");
  $("en").setAttribute("aria-pressed",String(lang==="en"));$("ko").setAttribute("aria-pressed",String(lang==="ko"));
  $("brand").textContent=name;$("profile-name").textContent=name;$("local-name").textContent=other||"";
  $("role").textContent=tr(profile.role);$("portrait").replaceChildren();
  if(profile.photo){const photo=document.createElement("img");photo.src=profile.photo;photo.alt=name;photo.onerror=()=>{$("portrait").textContent=profile.initials};$("portrait").append(photo)}else {$("portrait").textContent=profile.initials;$("portrait").setAttribute("aria-label",name)}
  $("eyebrow").textContent=t.eyebrow;$("hello").textContent=lang==="en"?t.hello+" "+name+".":t.hello+" "+name+"입니다.";$("bio").textContent=tr(profile.bio);
  $("navlinks").replaceChildren(...["about","research","education","publications","projects","news","contact"].map(id=>link(t[id+"Nav"]||t[id],"#"+id)));
  document.querySelectorAll("[data-label]").forEach(n=>n.textContent=t[n.dataset.label]);
  $("meta").replaceChildren();
  for(const v of [tr(profile.affiliation),profile.location]){if(v){let s=el("span");s.append(el("i","marker"),document.createTextNode(v));$("meta").append(s)}}
  if(profile.email){const a=link(profile.email,"mailto:"+profile.email);a.prepend(el("i","marker"));$("meta").append(a)}
  $("actions").replaceChildren();$("contact-links").replaceChildren();
  if(profile.cv)$("actions").append(link(t.cv,profile.cv,"btn primary"));
  if(profile.github){$("actions").append(link("GitHub ↗",profile.github,"btn"));$("contact-links").append(link("GitHub ↗",profile.github,"btn"))}
  if(profile.scholar){$("actions").append(link(t.scholar+" ↗",profile.scholar,"btn"));$("contact-links").append(link(t.scholar+" ↗",profile.scholar,"btn"))}
  if(profile.lab)$("actions").append(link(t.lab+" ↗",profile.lab,"btn"));
  if(profile.email)$("contact-links").prepend(link("Email", "mailto:"+profile.email,"btn primary"));
  $("contact-links").replaceChildren();
  $("contact-note").style.whiteSpace = "pre-line";
  $("contact-note").textContent =
    "Email: " + profile.email + "\n" +
    "GitHub: " + profile.github;
  const research=$("research-list");research.replaceChildren();
  if(profile.researchExamples){const note=el("p","empty",t.researchSample);note.style.gridColumn="1/-1";research.append(note)}
  for(const item of profile.interests){const c=el("article","card");c.append(el("span","accent"),el("h3","",tr(item.title)),el("p","",tr(item.text)));research.append(c)}
  const lists=[["education-list","education","emptyEducation"],["publication-list","publications","emptyPublications"],["project-list","projects","emptyProjects"],["news-list","news","emptyNews"]];
  for(const [id,key,msg] of lists){const dest=$(id);dest.replaceChildren();if(!profile[key].length){dest.append(el("p","empty",t[msg]));continue}
    for(const item of profile[key]){const entry=el("article","entry"),body=el("div");body.append(el("h3","",tr(item.title)),el("p","",tr(item.text)));if(item.links?.length){const links=el("div","entry-links");for(const l of item.links){if(l.url)links.append(link(tr(l.label)+" ↗",l.url))}body.append(links)}entry.append(el("div","date",item.date||""),body);dest.append(entry)}
  }
  $("copyright").textContent="© "+new Date().getFullYear()+" "+name;$("top-link").textContent=t.top;
  observeSections();
}
let observer;
function observeSections(){if(observer)observer.disconnect();if(!("IntersectionObserver" in window))return;observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll(".navlinks a").forEach(a=>{const active=a.hash==="#"+entry.target.id;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}}},{rootMargin:"-20% 0px -55% 0px"});document.querySelectorAll("main>[id]").forEach(s=>observer.observe(s))}
$("en").addEventListener("click",()=>{lang="en";render()});$("ko").addEventListener("click",()=>{lang="ko";render()});render();
