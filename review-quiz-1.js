'use strict';
(()=>{
const C=window.HindiCourse,id='review-1';
const rows=[
['Numbers','What number is इकतीस?', '31',['21','30','35'],'इकतीस is 31.'],
['Numbers','Choose the Hindi word for 32.','बत्तीस',['बाईस','तैंतीस','बयालीस'],'बत्तीस is 32; बाईस is 22.'],
['Numbers','What number is पैंतीस?','35',['25','33','39'],'पैंतीस is 35.'],
['Numbers','Choose the Hindi word for 38.','अड़तीस',['अट्ठाईस','छत्तीस','उनतालीस'],'अड़तीस is 38.'],
['Numbers','Which pair means 39 and 40, respectively?','उनतालीस, चालीस',['उनतीस, चालीस','चालीस, उनतालीस','अड़तीस, तीस'],'उनतालीस is 39 and चालीस is 40.'],
['Fractions','How much is पाव किलो?','¼ kilogram',['½ kilogram','¾ kilogram','1¼ kilograms'],'पाव is a quarter in this quantity expression.'],
['Fractions','How much is पौन किलो?','¾ kilogram',['¼ kilogram','½ kilogram','1½ kilograms'],'पौन is three quarters.'],
['Fractions','Choose the expression for 1½ kilograms.','डेढ़ किलो',['ढाई किलो','सवा किलो','पौने दो किलो'],'डेढ़ is one and a half.'],
['Fractions','How much is ढाई किलो?','2½ kilograms',['1½ kilograms','2¼ kilograms','2¾ kilograms'],'ढाई is two and a half.'],
['Time','What time is सवा तीन बजे?','3:15',['2:45','3:30','3:45'],'सवा adds a quarter hour to three.'],
['Time','Choose the expression for 4:45.','पौने पाँच बजे',['सवा पाँच बजे','पौने चार बजे','साढ़े चार बजे'],'पौने पाँच means a quarter before five.'],
['Time','What time is साढ़े छह बजे?','6:30',['6:15','5:45','7:30'],'साढ़े adds a half hour.'],
['Time','Choose the expression for 2:30.','ढाई बजे',['डेढ़ बजे','सवा दो बजे','पौने तीन बजे'],'ढाई बजे is half past two.'],
['Days','Which day is बुधवार?','Wednesday',['Monday','Tuesday','Thursday'],'बुधवार is Wednesday.'],
['Days','Which day follows शुक्रवार?','शनिवार',['गुरुवार','रविवार','मंगलवार'],'Saturday, शनिवार, follows Friday.'],
['Days','Choose the Hindi word for Sunday.','रविवार',['सोमवार','शनिवार','बुधवार'],'रविवार is Sunday.'],
['Prices','Choose the standard phrase using क़ीमत: What is the price of the apple?','सेब की क़ीमत क्या है?',['सेब का क़ीमत क्या है?','सेब के क़ीमत क्या हैं?','सेब की क़ीमत कौन है?'],'क़ीमत is feminine singular, so use की and है.'],
['Prices','Choose the singular दाम pattern for What is the price of the apple?','सेब का दाम क्या है?',['सेब की दाम क्या है?','सेब का दाम क्या हैं?','सेब के दाम क्या है?'],'Singular दाम uses का and है in this pattern.'],
['Prices','Choose the plural दाम pattern taught for asking apple prices.','सेब के दाम क्या हैं?',['सेब की दाम क्या हैं?','सेब के दाम क्या हूँ?','सेब का दाम क्या हैं?'],'Plural दाम takes के and हैं.'],
['Prices','Choose another correct way to ask How much is this apple?','यह सेब कितने का है?',['यह सेब कितनी की हैं?','यह सेब कितने का हूँ?','यह सेब कितना के है?'],'कितने का है is a taught price-question pattern with a masculine singular item.'],
['Prices','What does सेब दस रुपये किलो हैं mean in a shop?','Apples cost ten rupees per kilogram.',['Ten apples cost one rupee.','Apples weigh ten kilograms.','The shop has ten apples.'],'रुपये किलो gives the price per kilogram.'],
['Prices','Choose the polite request for half a kilogram of potatoes.','मुझे आधा किलो आलू दीजिए।',['मुझे ढाई किलो आलू दीजिए।','मुझे पौन किलो आलू दीजिए।','मुझे डेढ़ किलो आलू दीजिए।'],'आधा किलो is half a kilogram; दीजिए is respectful.'],
['Nouns','Choose the direct plural of लड़की.','लड़कियाँ',['लड़की','लड़कों','लड़कियों'],'लड़कियाँ is direct plural; लड़कियों is oblique plural.'],
['Nouns','Complete: मैं ___ के साथ जाता हूँ। (with the boys)','लड़कों',['लड़का','लड़के','लड़कियाँ'],'Plural oblique लड़कों is required before के साथ.'],
['Adjectives','Choose the correct phrase for blue books.','नीली किताबें',['नीला किताबें','नीले किताबें','नीली किताब'],'किताबें is feminine plural; use नीली.'],
['Adjectives','Choose the correct phrase for in the big room.','बड़े कमरे में',['बड़ा कमरा में','बड़ी कमरे में','बड़े कमरा में'],'Masculine singular oblique changes बड़ा कमरा to बड़े कमरे before में.'],
['Pronouns','Which present auxiliary agrees with respectful आप?','हैं',['हूँ','हो','है'],'आप takes plural/respectful हैं even for one person.'],
['Pronouns','Choose the familiar you pronoun.','तुम',['मैं','हम','वे'],'तुम is familiar you; आप is respectful you.'],
['Postpositions','Which phrase means in that room?','उस कमरे में',['वह कमरा में','उन कमरा पर','इस कमरे से'],'वह becomes उस before a postposition, and कमरा becomes कमरे.'],
['Postpositions','Which phrase means with these girls?','इन लड़कियों के साथ',['ये लड़कियाँ के साथ','इन लड़की का साथ','उन लड़कों के पास'],'इन and लड़कियों are plural oblique forms before के साथ.'],
['Possession','Complete: मेरे भाई ___ किताब।','की',['का','के','को'],'की agrees with the possessed noun किताब, not with भाई.'],
['Possession','Choose the phrase for my room.','मेरा कमरा',['मेरी कमरा','मेरे कमरा','मुझ कमरा'],'Masculine singular कमरा takes मेरा.'],
['Possession','Choose the phrase for my books.','मेरी किताबें',['मेरा किताबें','मेरे किताबें','मुझे किताबें'],'Feminine plural किताबें takes मेरी.'],
['Possession','Complete: यह ___ घर है। (your house; respectful)','आपका',['आपकी','आपके','तुम्हारी'],'Masculine singular घर takes आपका in respectful possession.'],
['Verbs','Choose I study Hindi every day, feminine speaker.','मैं रोज़ हिंदी पढ़ती हूँ।',['मैं रोज़ हिंदी पढ़ता हूँ।','मैं रोज़ हिंदी पढ़ती है।','मैं रोज़ हिंदी पढ़ती हो।'],'Feminine habitual पढ़ती plus first-person हूँ.'],
['Verbs','Choose We are studying now, all-female group.','हम अभी पढ़ रही हैं।',['हम अभी पढ़ रहा हैं।','हम अभी पढ़ रही है।','हम अभी पढ़ रहीं हूँ।'],'Feminine plural progressive uses रही हैं.'],
['Verbs','Choose I will go tomorrow, masculine speaker.','मैं कल जाऊँगा।',['मैं कल जाएगा।','मैं कल जाओगे।','मैं कल जाएँगे।'],'First-person future uses जाऊँगा.'],
['Verbs','Which question asks permission?','मैं एक सवाल पूछूँ?',['मैं एक सवाल पूछता हूँ।','मैं एक सवाल पूछ रहा हूँ।','मैं एक सवाल पूछूँगा।'],'पूछूँ is subjunctive; the question asks permission.'],
['Verbs','Choose Please sit, respectful address.','बैठिए।',['बैठो।','बैठ।','बैठता है।'],'बैठिए is respectful; बैठो is familiar, बैठ is intimate.'],
['Verbs','In a conversation about what your mother is probably doing now, what does मेरी माता जी अभी आराम कर रही होंगी mean?','My mother must be resting now.',['My mother used to rest.','My mother is required to rest.','My mother rested yesterday.'],'रही होंगी expresses a likely ongoing action here, with respectful feminine agreement.']
];
if(rows.length!==40)throw Error('Review must contain 40 questions');
C.TOPICS.push({id,hi:'पुनरावृत्ति प्रश्नोत्तरी – १',en:'Review Quiz - 1',group:'Reviews',desc:'40 questions: numbers to 40, fractions, time, weekdays, prices, vocabulary and grammar'});
rows.forEach(([tag,prompt,answer,others,why],i)=>{const choices=[...others];choices.splice(i%4,0,answer);C.BANK.push({id:'review1-'+(i+1),cat:id,kind:'mcq',prompt,answers:[answer],choices,why,level:2,tag});});C.COUNT_BY_TOPIC[id]=40;
window.HindiRevisions[id]='<h2>Review Quiz - 1</h2><p>Review numbers through forty, fractions, clock time, weekdays, price questions, nouns, adjectives, pronouns, postpositions, possession, and verb structures.</p><p><a href="#quiz/review-1">Start the 40-question review</a></p>';
})();
