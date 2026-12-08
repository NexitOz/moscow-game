'use strict';
// Narrative choices and aftermath, independent of the combat rules.
const Chapter=Object.freeze({
 titles:{warm:'Тепло в зале',air:'Голос Кольцевой',both:'Два огня'},
 choices:{
  warm:{name:'Подать питание в лазарет',hint:'Вера сохранит тепло. Передатчик погаснет.',log:'В лазарете ожили лампы. Передатчик замолчал.',result:SpeechBank.vera_warm.text,reward:['rag','rag'],xp:16},
  air:{name:'Подать питание на передатчик',hint:'Группа получит координаты. Лазарету придётся переехать.',log:'Денис передал координаты. Вера начала переносить пациентов к тёплым трубам.',result:SpeechBank.vera_air.text,reward:['water','vodka'],xp:16},
  both:{name:'Восстановить резервный блок',hint:'Нужны исправный блок и схема подключения.',log:'Свет в лазарете не мигает. Денис одновременно выводит группу по радио.',result:SpeechBank.vera_both.text+' «'+SpeechBank.radio_vdnh.text.replace(/\.$/,'')+'».',reward:['water','rag','rag'],xp:25}
 },
 sector:z=>z==='prospekt'||z==='post',
 ready:s=>!!(s.flags.veraBrief&&s.flags.denisBrief),
 pair:s=>!!(s.flags.reserve&&s.flags.circuit)
});
