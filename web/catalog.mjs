export const games = [
  {id:'story',name:{ar:'حكايتنا',en:'Our Story'},line:{ar:'خمس جزر. وكل خطوة تقرّب حكايتكم.',en:'Five islands. A story that grows with every step.'},minutes:30,free:'preview',mechanic:'story'},
  {id:'mind',name:{ar:'على بالك',en:'On Your Mind'},line:{ar:'اختيارك سر… هل يعرفه شريكك؟',en:'Your choice is a secret. Can your partner guess it?'},minutes:10,free:true,mechanic:'prediction'},
  {id:'lines',name:{ar:'بين السطور',en:'Between the Lines'},line:{ar:'جملة منك تفتح سالفة ما انقالت.',en:'Finish a thought. Begin a conversation.'},minutes:15,free:false,mechanic:'completion'},
  {id:'moments',name:{ar:'أول مرة',en:'First Moments'},line:{ar:'نفس الذكرى، ومن كل واحد حكاية.',en:'One memory. Two ways of remembering.'},minutes:20,free:false,mechanic:'timeline'},
  {id:'unspoken',name:{ar:'نظرة تكفي',en:'Unspoken'},line:{ar:'دورك تمثّل. والباقي يفهمونه عيونكم.',en:'Act it out. Let your expressions do the talking.'},minutes:5,free:true,mechanic:'mime'},
  {id:'sync',name:{ar:'نفس الموجة',en:'In Sync'},line:{ar:'اختاروا لحالكم… واكتشفوا وين تلتقون.',en:'Choose separately. See where you meet.'},minutes:10,free:false,mechanic:'match'},
  {id:'timed',name:{ar:'لحظة لك',en:'Your Moment'},line:{ar:'وقت صغير لشي يسعد الثاني.',en:'A little time to make each other smile.'},minutes:5,free:false,mechanic:'timer'},
  {id:'curtain',name:{ar:'خلف الستار',en:'Behind the Curtain'},line:{ar:'باب تختارونه يفتح مسار ما توقعتوه.',en:'Choose a door. Discover an unexpected path.'},minutes:15,free:false,mechanic:'branch'},
  {id:'messages',name:{ar:'لك وحدك',en:'Just for You'},line:{ar:'رسالتين مخفيات، ولحظة تفتحونها سوا.',en:'Two private messages. One moment to open them.'},minutes:10,free:false,mechanic:'letters'},
  {id:'afterhours',name:{ar:'آخر السهرة',en:'After Hours'},line:{ar:'خلو آخر الليلة لكلام من القلب.',en:'Leave the end of tonight for words from the heart.'},minutes:20,free:false,mechanic:'romance'},
];
export const stageNames = [
  {ar:'بداية الحكاية',en:'The beginning'},
  {ar:'أقرب لك',en:'Getting to know you'},
  {ar:'من القلب',en:'From the heart'},
  {ar:'أنا وأنت',en:'You and me'},
  {ar:'لحظتنا',en:'Our moment'},
];
export const achievementNames = {
  'first-story':{ar:'أول حكاية',en:'Our first story'},
  'in-sync':{ar:'على نفس الموجة',en:'In sync'},
  'different-night':{ar:'ليلة مختلفة',en:'A different night'},
  'ten-moments':{ar:'عشر لحظات',en:'Ten moments'},
  'discovery':{ar:'اكتشفنا بعض',en:'Getting to know us'},
  'new-story':{ar:'حكاية جديدة',en:'A new story'},
};
