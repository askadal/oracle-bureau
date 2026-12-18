// Один файл на сторону карты. Эту же иллюстрацию используем на открытке.
const art=(()=>{
  const back='cards/back.webp';
  function image(src){
    const img=new Image();
    if(src===back)img.fetchPriority='low';
    img.alt='';img.draggable=false;img.src=src;
    return img;
  }
  const cover=image(back);
  // В памяти остаются только иллюстрации для текущего расклада.
  const fronts=new Map();
  function front(key){
    if(!fronts.has(key))fronts.set(key,image(CARDS[key].image));
    return fronts.get(key);
  }
  function prepare(keys){
    for(const key of fronts.keys())if(!keys.includes(key))fronts.delete(key);
    for(const key of new Set(keys))front(key).decode().catch(()=>{});
  }
  return {back,front,cover,prepare};
})();
