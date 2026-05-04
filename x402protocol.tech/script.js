const mountainSection = document.getElementById('arctic-scroll');
const mountainImage = document.getElementById('arctic-mountain-image');
const mountainFrame = document.querySelector('.arctic-mountain-frame');
const mountainSteps = [...document.querySelectorAll('.arctic-mountain-copy article')];
let currentMountainStage = -1;
function setMountainStage(index){
  if(!mountainSteps.length || !mountainImage) return;
  index = Math.max(0, Math.min(mountainSteps.length - 1, index));
  if(index === currentMountainStage) return;
  currentMountainStage = index;
  const step = mountainSteps[index];
  mountainSteps.forEach((item, i) => item.classList.toggle('active', i === index));
  const next = step.dataset.image;
  if(mountainFrame) mountainFrame.setAttribute('data-stage', step.dataset.title || `Stage ${index + 1}`);
  if(next && !mountainImage.src.endsWith(next.replace('./',''))){
    mountainImage.classList.add('switching');
    setTimeout(() => { mountainImage.src = next; mountainImage.classList.remove('switching'); }, 80);
  }
}
function updateMountainOnScroll(){
  if(!mountainSteps.length) return;
  const center = window.innerHeight * 0.48;
  let best = 0;
  let bestDistance = Infinity;
  mountainSteps.forEach((step, index) => {
    const rect = step.getBoundingClientRect();
    const mid = rect.top + rect.height * 0.5;
    const distance = Math.abs(mid - center);
    if(distance < bestDistance){ bestDistance = distance; best = index; }
  });
  setMountainStage(best);
}
window.addEventListener('scroll', updateMountainOnScroll, {passive:true});
window.addEventListener('resize', updateMountainOnScroll);
updateMountainOnScroll();
