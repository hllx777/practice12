const chapters=[
  'HTML и CSS. Начал с разметки страницы, отступов и размеров текста для разных экранов.',
  'JavaScript. В «Кинобуквах» выбранные буквы хранятся в Set. Повторное нажатие не отнимает попытку.',
  'JSON и localStorage. «Десять треков» восстанавливают состояние после закрытия вкладки.',
  'Google Apps Script. В «Календаре дел» один список доступен через Telegram и браузер.',
  'Python и Streamlit. «Вне афиши» отправляет запрос к TMDB, проверяет ответ и выбирает фильмы.'
];
const buttons=document.querySelectorAll('#steps button');
function choose(index){
  document.getElementById('story').textContent=chapters[index];
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
}
buttons.forEach((b,i)=>b.onclick=()=>choose(i));
choose(0);

// Без поддержки наблюдателя и при отключённой анимации весь список сразу виден.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting){
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('article').forEach(item=>{
    if(item.getBoundingClientRect().top>innerHeight)item.classList.add('pending');
    observer.observe(item);
  });
}
