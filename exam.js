'use strict';
function exText(pair){
 const [label, sounds]=pair;
 const list=sounds.split(' ');
 if([...label].filter(c=>/\p{Script=Han}/u.test(c)).length!==list.length || list.some(s=>!/^[ㄅ-ㄩ˙ˊˇˋ]+$/u.test(s)))throw Error('Bad exam Zhuyin: '+label);
 WORDS[label]=list;
 return label;
}
const examUI=Object.fromEntries(Object.entries({
 sentence:['照樣造句','ㄓㄠˋ ㄧㄤˋ ㄗㄠˋ ㄐㄩˋ'],
 meaning:['同義詞・反義詞','ㄊㄨㄥˊ ㄧˋ ㄘˊ ㄈㄢˇ ㄧˋ ㄘˊ'],
 sample:['例句','ㄌㄧˋ ㄐㄩˋ'],
 pick:['選一張卡，把句子接完。','ㄒㄩㄢˇ ㄧˋ ㄓㄤ ㄎㄚˇ ㄅㄚˇ ㄐㄩˋ ˙ㄗ ㄐㄧㄝ ㄨㄢˊ'],
 same:['選出意思相近的詞。','ㄒㄩㄢˇ ㄔㄨ ㄧˋ ˙ㄙ ㄒㄧㄤ ㄐㄧㄣˋ ˙ㄉㄜ ㄘˊ'],
 opposite:['選出意思相反的詞。','ㄒㄩㄢˇ ㄔㄨ ㄧˋ ˙ㄙ ㄒㄧㄤ ㄈㄢˇ ˙ㄉㄜ ㄘˊ'],
 turn:['換你說！','ㄏㄨㄢˋ ㄋㄧˇ ㄕㄨㄛ'],
 own:['用同一個句型，再說一句。','ㄩㄥˋ ㄊㄨㄥˊ ㄧˊ ˙ㄍㄜ ㄐㄩˋ ㄒㄧㄥˊ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄐㄩˋ'],
 retry:['再想一想，不扣分。','ㄗㄞˋ ㄒㄧㄤˇ ㄧˋ ㄒㄧㄤˇ ㄅㄨˋ ㄎㄡˋ ㄈㄣ'],
 correct:['答對了！','ㄉㄚˊ ㄉㄨㄟˋ ˙ㄌㄜ'],
 next:['下一題','ㄒㄧㄚˋ ㄧˋ ㄊㄧˊ'],
 done:['練習完成！','ㄌㄧㄢˋ ㄒㄧˊ ㄨㄢˊ ㄔㄥˊ'],
}).map(([key,pair])=>[key,exText(pair)]));
function sentEx(sample,pattern,stem,...choices){
 return {sample:exText(sample),pattern:exText(pattern),stem:exText(stem),choices:choices.map(exText)};
}
function wordEx(kind,stem,...choices){return {kind,stem:exText(stem),choices:choices.map(exText)};}
const examData={
 sentence:[
  sentEx(['我先洗手，再吃飯。','ㄨㄛˇ ㄒㄧㄢ ㄒㄧˇ ㄕㄡˇ ㄗㄞˋ ㄔ ㄈㄢˋ'],['先……再……','ㄒㄧㄢ ㄗㄞˋ'],['我先觀察池塘，','ㄨㄛˇ ㄒㄧㄢ ㄍㄨㄢ ㄔㄚˊ ㄔˊ ㄊㄤˊ'],
   ['再畫下小蝌蚪。','ㄗㄞˋ ㄏㄨㄚˋ ㄒㄧㄚˋ ㄒㄧㄠˇ ㄎㄜ ㄉㄡˇ'],['先畫下小蝌蚪。','ㄒㄧㄢ ㄏㄨㄚˋ ㄒㄧㄚˋ ㄒㄧㄠˇ ㄎㄜ ㄉㄡˇ'],['因為有小蝌蚪。','ㄧㄣ ㄨㄟˋ ㄧㄡˇ ㄒㄧㄠˇ ㄎㄜ ㄉㄡˇ']),
  sentEx(['因為下雨，所以我帶傘。','ㄧㄣ ㄨㄟˋ ㄒㄧㄚˋ ㄩˇ ㄙㄨㄛˇ ㄧˇ ㄨㄛˇ ㄉㄞˋ ㄙㄢˇ'],['因為……所以……','ㄧㄣ ㄨㄟˋ ㄙㄨㄛˇ ㄧˇ'],['因為下了大雨，','ㄧㄣ ㄨㄟˋ ㄒㄧㄚˋ ˙ㄌㄜ ㄉㄚˋ ㄩˇ'],
   ['所以地上都是水。','ㄙㄨㄛˇ ㄧˇ ㄉㄧˋ ㄕㄤˋ ㄉㄡ ㄕˋ ㄕㄨㄟˇ'],['一邊踩水。','ㄧˋ ㄅㄧㄢ ㄘㄞˇ ㄕㄨㄟˇ'],['因為地上都是水。','ㄧㄣ ㄨㄟˋ ㄉㄧˋ ㄕㄤˋ ㄉㄡ ㄕˋ ㄕㄨㄟˇ']),
  sentEx(['我一邊走路，一邊唱歌。','ㄨㄛˇ ㄧˋ ㄅㄧㄢ ㄗㄡˇ ㄌㄨˋ ㄧˋ ㄅㄧㄢ ㄔㄤˋ ㄍㄜ'],['一邊……一邊……','ㄧˋ ㄅㄧㄢ ㄧˋ ㄅㄧㄢ'],['青蛙一邊游泳，','ㄑㄧㄥ ㄨㄚ ㄧˋ ㄅㄧㄢ ㄧㄡˊ ㄩㄥˇ'],
   ['一邊找朋友。','ㄧˋ ㄅㄧㄢ ㄓㄠˇ ㄆㄥˊ ㄧㄡˇ'],['再找朋友。','ㄗㄞˋ ㄓㄠˇ ㄆㄥˊ ㄧㄡˇ'],['雖然找朋友。','ㄙㄨㄟ ㄖㄢˊ ㄓㄠˇ ㄆㄥˊ ㄧㄡˇ']),
  sentEx(['雖然這題很難，但是我想再試。','ㄙㄨㄟ ㄖㄢˊ ㄓㄜˋ ㄊㄧˊ ㄏㄣˇ ㄋㄢˊ ㄉㄢˋ ㄕˋ ㄨㄛˇ ㄒㄧㄤˇ ㄗㄞˋ ㄕˋ'],['雖然……但是……','ㄙㄨㄟ ㄖㄢˊ ㄉㄢˋ ㄕˋ'],['雖然小蝌蚪游得慢，','ㄙㄨㄟ ㄖㄢˊ ㄒㄧㄠˇ ㄎㄜ ㄉㄡˇ ㄧㄡˊ ˙ㄉㄜ ㄇㄢˋ'],
   ['但是牠沒有放棄。','ㄉㄢˋ ㄕˋ ㄊㄚ ㄇㄟˊ ㄧㄡˇ ㄈㄤˋ ㄑㄧˋ'],['因為牠沒有放棄。','ㄧㄣ ㄨㄟˋ ㄊㄚ ㄇㄟˊ ㄧㄡˇ ㄈㄤˋ ㄑㄧˋ'],['然後沒有放棄。','ㄖㄢˊ ㄏㄡˋ ㄇㄟˊ ㄧㄡˇ ㄈㄤˋ ㄑㄧˋ']),
 ],
 meaning:[
  wordEx('same',['漸漸','ㄐㄧㄢˋ ㄐㄧㄢˋ'],['慢慢','ㄇㄢˋ ㄇㄢˋ'],['突然','ㄊㄨˊ ㄖㄢˊ'],['立刻','ㄌㄧˋ ㄎㄜˋ']),
  wordEx('opposite',['出現','ㄔㄨ ㄒㄧㄢˋ'],['消失','ㄒㄧㄠ ㄕ'],['到達','ㄉㄠˋ ㄉㄚˊ'],['現身','ㄒㄧㄢˋ ㄕㄣ']),
  wordEx('same',['觀察','ㄍㄨㄢ ㄔㄚˊ'],['仔細看','ㄗˇ ㄒㄧˋ ㄎㄢˋ'],['大聲說','ㄉㄚˋ ㄕㄥ ㄕㄨㄛ'],['用力推','ㄩㄥˋ ㄌㄧˋ ㄊㄨㄟ']),
  wordEx('opposite',['收起','ㄕㄡ ㄑㄧˇ'],['拿出','ㄋㄚˊ ㄔㄨ'],['放好','ㄈㄤˋ ㄏㄠˇ'],['整理','ㄓㄥˇ ㄌㄧˇ']),
  wordEx('same',['親切','ㄑㄧㄣ ㄑㄧㄝˋ'],['和善','ㄏㄜˊ ㄕㄢˋ'],['冷淡','ㄌㄥˇ ㄉㄢˋ'],['安靜','ㄢ ㄐㄧㄥˋ']),
  wordEx('opposite',['繼續','ㄐㄧˋ ㄒㄩˋ'],['停止','ㄊㄧㄥˊ ㄓˇ'],['接著','ㄐㄧㄝ ˙ㄓㄜ'],['進行','ㄐㄧㄣˋ ㄒㄧㄥˊ']),
 ]
};
const examByCourse={
 '9':examData,
 '10':{
 sentence:[
  sentEx(["我先洗手，再吃飯。","ㄨㄛˇ ㄒㄧㄢ ㄒㄧˇ ㄕㄡˇ ㄗㄞˋ ㄔ ㄈㄢˋ"],["先……再……","ㄒㄧㄢ ㄗㄞˋ"],["我們先整理球場，","ㄨㄛˇ ˙ㄇㄣ ㄒㄧㄢ ㄓㄥˇ ㄌㄧˇ ㄑㄧㄡˊ ㄔㄤˇ"],["再開始比賽。","ㄗㄞˋ ㄎㄞ ㄕˇ ㄅㄧˇ ㄙㄞˋ"],["先開始比賽。","ㄒㄧㄢ ㄎㄞ ㄕˇ ㄅㄧˇ ㄙㄞˋ"],["因為要比賽。","ㄧㄣ ㄨㄟˋ ㄧㄠˋ ㄅㄧˇ ㄙㄞˋ"]),
  sentEx(["因為下雨，所以我帶傘。","ㄧㄣ ㄨㄟˋ ㄒㄧㄚˋ ㄩˇ ㄙㄨㄛˇ ㄧˇ ㄨㄛˇ ㄉㄞˋ ㄙㄢˇ"],["因為……所以……","ㄧㄣ ㄨㄟˋ ㄙㄨㄛˇ ㄧˇ"],["因為足球不見了，","ㄧㄣ ㄨㄟˋ ㄗㄨˊ ㄑㄧㄡˊ ㄅㄨˊ ㄐㄧㄢˋ ˙ㄌㄜ"],["所以大家一起找。","ㄙㄨㄛˇ ㄧˇ ㄉㄚˋ ㄐㄧㄚ ㄧˋ ㄑㄧˇ ㄓㄠˇ"],["但是大家一起找。","ㄉㄢˋ ㄕˋ ㄉㄚˋ ㄐㄧㄚ ㄧˋ ㄑㄧˇ ㄓㄠˇ"],["因為大家一起找。","ㄧㄣ ㄨㄟˋ ㄉㄚˋ ㄐㄧㄚ ㄧˋ ㄑㄧˇ ㄓㄠˇ"]),
  sentEx(["我一邊走路，一邊唱歌。","ㄨㄛˇ ㄧˋ ㄅㄧㄢ ㄗㄡˇ ㄌㄨˋ ㄧˋ ㄅㄧㄢ ㄔㄤˋ ㄍㄜ"],["一邊……一邊……","ㄧˋ ㄅㄧㄢ ㄧˋ ㄅㄧㄢ"],["男孩一邊跑，","ㄋㄢˊ ㄏㄞˊ ㄧˋ ㄅㄧㄢ ㄆㄠˇ"],["一邊喊隊友。","ㄧˋ ㄅㄧㄢ ㄏㄢˇ ㄉㄨㄟˋ ㄧㄡˇ"],["再喊隊友。","ㄗㄞˋ ㄏㄢˇ ㄉㄨㄟˋ ㄧㄡˇ"],["所以喊隊友。","ㄙㄨㄛˇ ㄧˇ ㄏㄢˇ ㄉㄨㄟˋ ㄧㄡˇ"]),
  sentEx(["雖然這題很難，但是我想再試。","ㄙㄨㄟ ㄖㄢˊ ㄓㄜˋ ㄊㄧˊ ㄏㄣˇ ㄋㄢˊ ㄉㄢˋ ㄕˋ ㄨㄛˇ ㄒㄧㄤˇ ㄗㄞˋ ㄕˋ"],["雖然……但是……","ㄙㄨㄟ ㄖㄢˊ ㄉㄢˋ ㄕˋ"],["雖然時間不夠，","ㄙㄨㄟ ㄖㄢˊ ㄕˊ ㄐㄧㄢ ㄅㄨˊ ㄍㄡˋ"],["但是大家不放棄。","ㄉㄢˋ ㄕˋ ㄉㄚˋ ㄐㄧㄚ ㄅㄨˊ ㄈㄤˋ ㄑㄧˋ"],["因為大家不放棄。","ㄧㄣ ㄨㄟˋ ㄉㄚˋ ㄐㄧㄚ ㄅㄨˊ ㄈㄤˋ ㄑㄧˋ"],["一邊找球。","ㄧˋ ㄅㄧㄢ ㄓㄠˇ ㄑㄧㄡˊ"]),
 ],
 meaning:[
  wordEx("same",["合作","ㄏㄜˊ ㄗㄨㄛˋ"],["一起做","ㄧˋ ㄑㄧˇ ㄗㄨㄛˋ"],["分開做","ㄈㄣ ㄎㄞ ㄗㄨㄛˋ"],["不必做","ㄅㄨˊ ㄅㄧˋ ㄗㄨㄛˋ"]),
  wordEx("opposite",["足夠","ㄗㄨˊ ㄍㄡˋ"],["不足","ㄅㄨˋ ㄗㄨˊ"],["充足","ㄔㄨㄥ ㄗㄨˊ"],["剛好","ㄍㄤ ㄏㄠˇ"]),
  wordEx("same",["告訴","ㄍㄠˋ ㄙㄨˋ"],["說給對方聽","ㄕㄨㄛ ㄍㄟˇ ㄉㄨㄟˋ ㄈㄤ ㄊㄧㄥ"],["藏起來","ㄘㄤˊ ㄑㄧˇ ㄌㄞˊ"],["忘記了","ㄨㄤˋ ㄐㄧˋ ˙ㄌㄜ"]),
  wordEx("opposite",["相信","ㄒㄧㄤ ㄒㄧㄣˋ"],["懷疑","ㄏㄨㄞˊ ㄧˊ"],["信任","ㄒㄧㄣˋ ㄖㄣˋ"],["答應","ㄉㄚ ㄧㄥˋ"]),
  wordEx("same",["辦法","ㄅㄢˋ ㄈㄚˇ"],["方法","ㄈㄤ ㄈㄚˇ"],["原因","ㄩㄢˊ ㄧㄣ"],["結果","ㄐㄧㄝˊ ㄍㄨㄛˇ"]),
  wordEx("opposite",["順利","ㄕㄨㄣˋ ㄌㄧˋ"],["不順利","ㄅㄨˊ ㄕㄨㄣˋ ㄌㄧˋ"],["平順","ㄆㄧㄥˊ ㄕㄨㄣˋ"],["成功","ㄔㄥˊ ㄍㄨㄥ"]),
 ]
},
 '11':{
 sentence:[
  sentEx(["我先洗手，再吃飯。","ㄨㄛˇ ㄒㄧㄢ ㄒㄧˇ ㄕㄡˇ ㄗㄞˋ ㄔ ㄈㄢˋ"],["先……再……","ㄒㄧㄢ ㄗㄞˋ"],["她們先買電池，","ㄊㄚ ˙ㄇㄣ ㄒㄧㄢ ㄇㄞˇ ㄉㄧㄢˋ ㄔˊ"],["再把燈點亮。","ㄗㄞˋ ㄅㄚˇ ㄉㄥ ㄉㄧㄢˇ ㄌㄧㄤˋ"],["先把燈點亮。","ㄒㄧㄢ ㄅㄚˇ ㄉㄥ ㄉㄧㄢˇ ㄌㄧㄤˋ"],["因為要點燈。","ㄧㄣ ㄨㄟˋ ㄧㄠˋ ㄉㄧㄢˇ ㄉㄥ"]),
  sentEx(["因為下雨，所以我帶傘。","ㄧㄣ ㄨㄟˋ ㄒㄧㄚˋ ㄩˇ ㄙㄨㄛˇ ㄧˇ ㄨㄛˇ ㄉㄞˋ ㄙㄢˇ"],["因為……所以……","ㄧㄣ ㄨㄟˋ ㄙㄨㄛˇ ㄧˇ"],["因為小雞離開了雞窩，","ㄧㄣ ㄨㄟˋ ㄒㄧㄠˇ ㄐㄧ ㄌㄧˊ ㄎㄞ ˙ㄌㄜ ㄐㄧ ㄨㄛ"],["所以母雞向女孩求助。","ㄙㄨㄛˇ ㄧˇ ㄇㄨˇ ㄐㄧ ㄒㄧㄤˋ ㄋㄩˇ ㄏㄞˊ ㄑㄧㄡˊ ㄓㄨˋ"],["但是母雞向女孩求助。","ㄉㄢˋ ㄕˋ ㄇㄨˇ ㄐㄧ ㄒㄧㄤˋ ㄋㄩˇ ㄏㄞˊ ㄑㄧㄡˊ ㄓㄨˋ"],["因為母雞在找小雞。","ㄧㄣ ㄨㄟˋ ㄇㄨˇ ㄐㄧ ㄗㄞˋ ㄓㄠˇ ㄒㄧㄠˇ ㄐㄧ"]),
  sentEx(["我一邊走路，一邊唱歌。","ㄨㄛˇ ㄧˋ ㄅㄧㄢ ㄗㄡˇ ㄌㄨˋ ㄧˋ ㄅㄧㄢ ㄔㄤˋ ㄍㄜ"],["一邊……一邊……","ㄧˋ ㄅㄧㄢ ㄧˋ ㄅㄧㄢ"],["小雞一邊啄米，","ㄒㄧㄠˇ ㄐㄧ ㄧˋ ㄅㄧㄢ ㄓㄨㄛˊ ㄇㄧˇ"],["一邊發出叫聲。","ㄧˋ ㄅㄧㄢ ㄈㄚ ㄔㄨ ㄐㄧㄠˋ ㄕㄥ"],["所以發出叫聲。","ㄙㄨㄛˇ ㄧˇ ㄈㄚ ㄔㄨ ㄐㄧㄠˋ ㄕㄥ"],["再發出叫聲。","ㄗㄞˋ ㄈㄚ ㄔㄨ ㄐㄧㄠˋ ㄕㄥ"]),
  sentEx(["雖然這題很難，但是我想再試。","ㄙㄨㄟ ㄖㄢˊ ㄓㄜˋ ㄊㄧˊ ㄏㄣˇ ㄋㄢˊ ㄉㄢˋ ㄕˋ ㄨㄛˇ ㄒㄧㄤˇ ㄗㄞˋ ㄕˋ"],["雖然……但是……","ㄙㄨㄟ ㄖㄢˊ ㄉㄢˋ ㄕˋ"],["雖然小燈不貴，","ㄙㄨㄟ ㄖㄢˊ ㄒㄧㄠˇ ㄉㄥ ㄅㄨˊ ㄍㄨㄟˋ"],["但是它很亮。","ㄉㄢˋ ㄕˋ ㄊㄚ ㄏㄣˇ ㄌㄧㄤˋ"],["因為它很亮。","ㄧㄣ ㄨㄟˋ ㄊㄚ ㄏㄣˇ ㄌㄧㄤˋ"],["一邊開燈。","ㄧˋ ㄅㄧㄢ ㄎㄞ ㄉㄥ"]),
 ],
 meaning:[
  wordEx("same",["清晨","ㄑㄧㄥ ㄔㄣˊ"],["一大早","ㄧˊ ㄉㄚˋ ㄗㄠˇ"],["中午","ㄓㄨㄥ ㄨˇ"],["夜晚","ㄧㄝˋ ㄨㄢˇ"]),
  wordEx("opposite",["安靜","ㄢ ㄐㄧㄥˋ"],["吵鬧","ㄔㄠˇ ㄋㄠˋ"],["寧靜","ㄋㄧㄥˊ ㄐㄧㄥˋ"],["平靜","ㄆㄧㄥˊ ㄐㄧㄥˋ"]),
  wordEx("same",["雜亂","ㄗㄚˊ ㄌㄨㄢˋ"],["亂七八糟","ㄌㄨㄢˋ ㄑㄧ ㄅㄚ ㄗㄠ"],["整整齊齊","ㄓㄥˇ ㄓㄥˇ ㄑㄧˊ ㄑㄧˊ"],["乾乾淨淨","ㄍㄢ ㄍㄢ ㄐㄧㄥˋ ㄐㄧㄥˋ"]),
  wordEx("opposite",["離開","ㄌㄧˊ ㄎㄞ"],["回來","ㄏㄨㄟˊ ㄌㄞˊ"],["走遠","ㄗㄡˇ ㄩㄢˇ"],["出走","ㄔㄨ ㄗㄡˇ"]),
  wordEx("same",["求助","ㄑㄧㄡˊ ㄓㄨˋ"],["請人幫忙","ㄑㄧㄥˇ ㄖㄣˊ ㄅㄤ ㄇㄤˊ"],["拒絕幫忙","ㄐㄩˋ ㄐㄩㄝˊ ㄅㄤ ㄇㄤˊ"],["自己想辦法","ㄗˋ ㄐㄧˇ ㄒㄧㄤˇ ㄅㄢˋ ㄈㄚˇ"]),
  wordEx("opposite",["昂貴","ㄤˊ ㄍㄨㄟˋ"],["便宜","ㄆㄧㄢˊ ㄧˊ"],["很貴","ㄏㄣˇ ㄍㄨㄟˋ"],["值錢","ㄓˊ ㄑㄧㄢˊ"]),
 ]
}
};
const activeExam=()=>examByCourse[model.course];
let ex={};
function beginExam(kind,from){
 ex={kind,from,index:0,order:activeExam()[kind].map(q=>shuffleRadical(q.choices.map((_,i)=>i))),won:false,wrong:-1};
 model.mode='exam';move();
}
function nextExamAction(a){
 if(a==='exBack'){model.mode=ex.from;move();return;}
 if(a==='exAgain'){beginExam(ex.kind,ex.from);return;}
 const q=activeExam()[ex.kind][ex.index];if(!q)return;
 if(a==='exNext'&&ex.won){ex.index++;ex.won=false;ex.wrong=-1;move();return;}
 if(ex.won||!/^exPick[0-2]$/.test(a))return;
 const n=Number(a.at(-1));ex.won=n===0;ex.wrong=ex.won?-1:n;
 renderExam(ex.won?'exNext':a);
}
function renderExam(focus){
 const set=activeExam()[ex.kind],q=set[ex.index],sentence=ex.kind==='sentence';
 const txt=k=>annotated(examUI[k]);
 const header='<div class="layout v2"><div class="hud"><div class="bookname">'+annotated(course().title)+'</div><div class="hud-actions">'+courseSelector()+ctl(ex.from==='game'?(model.course==='9'?'池塘找字':'找一找'):'回到故事','exBack','subtle')+'</div></div>';
 if(!q){app.innerHTML=header+'<section class="finish"><div class="treasure" aria-hidden="true">'+({10:"⚽",11:"🐣"}[model.course]||"🐸")+'</div><h1>'+txt('done')+'</h1>'+ctl('再玩一次','exAgain','primary')+'</section></div>';return;}
 const opts=ex.order[ex.index].map(i=>ctl(q.choices[i],'exPick'+i,'exChoice'+(ex.won&&i===0?' exRight':i===ex.wrong?' exRetry':''),ex.won?'disabled':'')).join('');
 const card=sentence?'<div class="exModel"><strong>'+txt('sample')+'</strong><p>'+annotated(q.sample)+'</p><p>'+annotated(q.pattern)+'</p></div>':'';
 const line=annotated(q.stem)+(sentence?(ex.won?annotated(q.choices[0]):'<span class="exBlank" aria-hidden="true">＿＿</span>'):'');
 const after=ex.won?(sentence?'<p>'+txt('turn')+' '+txt('own')+'</p>':'<p>'+annotated(q.stem)+' <span aria-hidden="true">'+(q.kind==='same'?'≈':'↔')+'</span> '+annotated(q.choices[0])+'</p>'):'';
 app.innerHTML=header+'<section class="rhCard exLesson"><header class="rhHead"><h1>'+txt(ex.kind)+'</h1><span class="rhRound" aria-label="目前題目">'+(ex.index+1)+' / '+set.length+'</span></header>'+card+'<p>'+txt(sentence?'pick':q.kind)+'</p><div class="exStem">'+line+'</div><div class="exOptions">'+opts+'</div><div class="response exStatus" role="status">'+(ex.won?txt('correct'):ex.wrong>=0?txt('retry'):'')+after+'</div><div class="questnav">'+(ex.won?ctl(examUI.next,'exNext','primary'):'')+'</div></section></div>';
 if(focus)app.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});
}
