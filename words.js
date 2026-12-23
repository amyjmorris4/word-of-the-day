// One word per line, in day order. Line 1 of each list appears on the same day, so keep their meanings different.
// Fields: word | part of speech | how to say it | meaning | example | English translation of the example (not for English)
// To add words, add a line to all three lists.
const WORDS = {
en: `
cogent|adjective|KOH-junt|clear and convincing|She made a cogent case for delaying the launch.
galvanize|verb|GAL-vuh-nyze|to spur people into action|The client's feedback galvanized the whole team.
judicious|adjective|joo-DISH-us|showing good judgment|Judicious use of the budget kept the project on track.
salient|adjective|SAY-lee-unt|most important or noticeable|Let me summarize the salient points of the proposal.
conflate|verb|kun-FLAYT|to wrongly treat two things as one|We shouldn't conflate being busy with being productive.
tenuous|adjective|TEN-yoo-us|weak, barely holding|The link between the campaign and the sales is tenuous.
assuage|verb|uh-SWAYJ|to ease a worry or fear|A clear timeline helped assuage the client's concerns.
serendipity|noun|serr-un-DIP-ih-tee|a happy discovery made by chance|We found the café by pure serendipity.
laconic|adjective|luh-KON-ik|using very few words|His laconic reply was simply "No."
ameliorate|verb|uh-MEEL-yuh-rayt|to make something bad better|New lighting did little to ameliorate the gloom.
gossamer|noun, adjective|GOSS-uh-mer|something very light, thin and delicate|A gossamer curtain moved in the breeze.
equivocate|verb|ih-KWIV-uh-kayt|to speak vaguely to avoid committing yourself|Asked about the deadline, he equivocated.
sanguine|adjective|SANG-gwin|optimistic, especially when things are difficult|She is sanguine about finding a solution.
palimpsest|noun|PAL-imp-sest|something reused that still shows traces of its past|The old city is a palimpsest of cultures.
obfuscate|verb|OB-fuh-skayt|to make something deliberately unclear|The jargon only obfuscates the real cost.
perspicacious|adjective|pur-spih-KAY-shus|quick to notice and understand things|A perspicacious reader will spot the clue early.
halcyon|adjective|HAL-see-un|calm, happy and golden, usually of the past|They spoke of the halcyon days of summer.
eschew|verb|ess-CHOO|to avoid something on purpose|He eschews social media entirely.
zeitgeist|noun|TSYTE-gyste|the spirit or mood of a particular time|The song captured the zeitgeist of the decade.
mellifluous|adjective|muh-LIF-loo-us|smooth and sweet to hear|Her mellifluous voice suited the radio.
quixotic|adjective|kwik-SOT-ik|idealistic in an unrealistic way|It was a quixotic plan to cross the lake by raft.
penchant|noun|PEN-chunt|a strong liking or habit|She has a penchant for colourful scarves.
taciturn|adjective|TASS-ih-turn|reserved, saying little|The taciturn driver nodded and pulled away.
burgeon|verb|BUR-jun|to grow or develop quickly|Interest in the course has burgeoned this year.
ephemera|noun|ih-FEM-er-uh|things meant to be used briefly and thrown away|He collects ephemera such as old train tickets.
petrichor|noun|PET-rih-kor|the pleasant smell of rain on dry ground|Petrichor rose from the path after the storm.
gregarious|adjective|gruh-GAIR-ee-us|sociable, fond of company|Our gregarious neighbour knows everyone.
vacillate|verb|VASS-ih-layt|to keep changing your mind|I vacillated between the two apartments.
nadir|noun|NAY-deer|the lowest point|The loss marked the nadir of the season.
fastidious|adjective|fa-STID-ee-us|very careful about detail or cleanliness|He is fastidious about his record collection.
ebullient|adjective|ih-BULL-yunt|full of cheerful energy|The ebullient host greeted every guest.
circumspect|adjective|SUR-kum-spekt|cautious, thinking about risks first|Be circumspect about what you share online.
cacophony|noun|kuh-KOFF-uh-nee|a harsh mixture of sounds|A cacophony of car horns woke us.
ineffable|adjective|in-EFF-uh-bul|too great to be put into words|The view filled her with ineffable joy.
vestige|noun|VESS-tij|a small trace of something that has gone|The wall is the last vestige of the fort.
recalcitrant|adjective|rih-KAL-sih-trunt|stubbornly refusing to cooperate|She coaxed the recalcitrant engine to life.
extol|verb|ik-STOHL|to praise highly|He extols the virtues of a daily walk.
liminal|adjective|LIM-ih-nul|in between two stages or places|Airports are strange, liminal spaces.
conundrum|noun|kuh-NUN-drum|a confusing or difficult problem|Where to seat everyone was a real conundrum.
pernicious|adjective|per-NISH-us|harmful in a slow or hidden way|Gossip had a pernicious effect on the team.
abscond|verb|ub-SKOND|to leave secretly, often with something|The raccoon absconded with our sandwiches.
verdant|adjective|VUR-dunt|green with plants|The train crossed a verdant valley.
ersatz|adjective|AIR-zahts|an inferior imitation|They drank ersatz coffee made from chicory.
hubris|noun|HYOO-bris|excessive pride that invites a fall|Hubris led him to ignore every warning.
ruminate|verb|ROO-mih-nayt|to think about something over and over|She ruminated on the question all evening.
juxtapose|verb|JUK-stuh-pohz|to place side by side for contrast|The exhibit juxtaposes old maps and new ones.
crepuscular|adjective|krih-PUSS-kyuh-ler|active or happening at dusk or dawn|Rabbits are crepuscular animals.
panacea|noun|pan-uh-SEE-uh|a supposed cure for every problem|Technology is no panacea.
erudite|adjective|AIR-yuh-dyte|showing deep learning|His erudite lecture was surprisingly funny.
coalesce|verb|koh-uh-LESS|to come together into one|Their ideas coalesced into a plan.
wistful|adjective|WIST-ful|sad in a gentle, longing way|He gave the old house a wistful look.
anathema|noun|uh-NATH-uh-muh|something you detest completely|Early mornings are anathema to her.
prosaic|adjective|proh-ZAY-ik|plain, lacking imagination|The real explanation was more prosaic.
exacerbate|verb|ig-ZASS-er-bayt|to make a problem worse|Skipping lunch exacerbated her bad mood.
insouciant|adjective|in-SOO-see-unt|carefree, unconcerned|He gave an insouciant shrug.
dearth|noun|durth|a lack or shortage|There is a dearth of good bakeries nearby.
lucid|adjective|LOO-sid|clear and easy to understand|She gave a lucid account of the events.
corroborate|verb|kuh-ROB-uh-rayt|to support with evidence|Two witnesses corroborated his story.
apricity|noun|uh-PRISS-ih-tee|the warmth of the sun in winter (rare)|We sat on the steps, enjoying the apricity.
intrepid|adjective|in-TREP-id|fearless and adventurous|The intrepid hikers set off before dawn.
acumen|noun|AK-yuh-mun|the ability to judge well and quickly|Her business acumen saved the shop.
nascent|adjective|NAY-sunt|just beginning to develop|The nascent company had three employees.
`,
hu: `
kitartás|noun|KIT-or-tahsh|perseverance|A nyelvtanuláshoz kitartás kell.|Learning a language takes perseverance.
megbízható|adjective|MEG-beez-ho-toh|reliable|Ő egy megbízható kolléga.|She is a reliable colleague.
hangulat|noun|HON-goo-lot|mood, atmosphere|Jó volt a hangulat a bulin.|The atmosphere at the party was good.
elintéz|verb|EL-in-tayz|to take care of, to get done|Holnap elintézem.|I'll take care of it tomorrow.
ráér|verb|RAH-ayr|to have time, to be free|Ráérsz ma este?|Are you free this evening?
csalódott|adjective|CHO-loh-dot|disappointed|Csalódott voltam az eredmény miatt.|I was disappointed with the result.
szokás|noun|SO-kahsh|habit, custom|Ez egy régi magyar szokás.|This is an old Hungarian custom.
küszöb|noun|KEW-sub|threshold, doorstep|Megállt a küszöbön.|She stopped on the threshold.
kíváncsi|adjective|KEE-vahn-chee|curious|Kíváncsi vagyok a véleményedre.|I'm curious about your opinion.
megold|verb|MEG-old|to solve|Meg tudod oldani ezt a feladatot?|Can you solve this exercise?
élmény|noun|AYL-mayny|a memorable experience|Felejthetetlen élmény volt.|It was an unforgettable experience.
türelem|noun|TEW-reh-lem|patience|Türelem rózsát terem.|Patience grows roses. (proverb)
egyébként|adverb|EDY-ayb-kaynt|by the way; otherwise|Egyébként te mit gondolsz?|By the way, what do you think?
szivárvány|noun|SEE-vahr-vahny|rainbow|Eső után szivárvány jelent meg az égen.|After the rain, a rainbow appeared in the sky.
ragaszkodik|verb|ROG-oss-ko-dik|to insist on, to be attached to (+ -hoz/-hez/-höz)|Ragaszkodom hozzá, hogy én fizessek.|I insist on paying.
őszinte|adjective|UR-sin-teh|sincere, honest|Légy őszinte velem!|Be honest with me!
rábeszél|verb|RAH-beh-sayl|to persuade, to talk into (+ -ra/-re)|Rábeszélt, hogy menjek vele.|She talked me into going with her.
lehetőség|noun|LEH-heh-tur-shayg|opportunity, possibility|Ez egy remek lehetőség.|This is a great opportunity.
pontos|adjective|PON-tosh|punctual, exact|Mindig pontos vagyok.|I'm always punctual.
pillangó|noun|PIL-lon-goh|butterfly|Egy pillangó szállt a virágra.|A butterfly landed on the flower.
megszokik|verb|MEG-so-kik|to get used to|Nehéz megszokni a hideget.|It's hard to get used to the cold.
állítólag|adverb|AHL-lee-toh-log|supposedly, allegedly|Állítólag holnap havazni fog.|Supposedly it will snow tomorrow.
kihívás|noun|KEE-hee-vahsh|challenge|Szeretem az új kihívásokat.|I like new challenges.
honvágy|noun|HON-vahdy|homesickness|Néha honvágyam van.|Sometimes I'm homesick.
lelkes|adjective|LEL-kesh|enthusiastic|A csapat nagyon lelkes volt.|The team was very enthusiastic.
elhalaszt|verb|EL-ho-lost|to postpone|Elhalasztották a találkozót.|They postponed the meeting.
fogalom|noun|FO-go-lom|concept, notion|Fogalmam sincs.|I have no idea.
ügyes|adjective|EW-dyesh|skilful, clever|Nagyon ügyes vagy!|You're really good at this!
csillag|noun|CHIL-log|star|Tele van az ég csillagokkal.|The sky is full of stars.
kölcsönkér|verb|KUL-chun-kayr|to borrow|Kölcsönkérhetem a tolladat?|May I borrow your pen?
váratlan|adjective|VAH-rot-lon|unexpected|Váratlan vendégek érkeztek.|Unexpected guests arrived.
ismerős|adjective, noun|ISH-meh-rursh|familiar; an acquaintance|Ismerős a hangod.|Your voice is familiar.
rendszerint|adverb|REND-seh-rint|usually|Rendszerint hétkor kelek.|I usually get up at seven.
bátorság|noun|BAH-tor-shahg|courage|Bátorság kell hozzá.|It takes courage.
emlékszik|verb|EM-layk-sik|to remember (+ -ra/-re)|Emlékszel rám?|Do you remember me?
környék|noun|KUR-nyayk|neighbourhood, area|Csendes környéken lakunk.|We live in a quiet neighbourhood.
makacs|adjective|MO-koch|stubborn|Makacs, mint az öszvér.|Stubborn as a mule.
villám|noun|VIL-lahm|lightning|A villám egy fába csapott.|The lightning struck a tree.
abbahagy|verb|OB-bo-hody|to stop, to quit|Abbahagyta a dohányzást.|He quit smoking.
tapasztalat|noun|TO-poss-to-lot|experience, the knowledge you gain|Sok tapasztalata van.|She has a lot of experience.
különben|adverb|KEW-lun-ben|otherwise, or else|Siess, különben elkésünk!|Hurry, or else we'll be late!
hűség|noun|HEW-shayg|loyalty|A kutya a hűség jelképe.|The dog is a symbol of loyalty.
szórakoztató|adjective|SOH-ro-koz-to-toh|entertaining|Szórakoztató film volt.|It was an entertaining film.
rájön|verb|RAH-yun|to realize, to figure out (+ -ra/-re)|Rájöttem a megoldásra.|I figured out the solution.
napfény|noun|NOP-fayny|sunlight|A szoba tele van napfénnyel.|The room is full of sunlight.
nyugodt|adjective|NYOO-gott|calm|Maradj nyugodt!|Stay calm!
döntés|noun|DUN-taysh|decision|Nehéz döntés volt.|It was a difficult decision.
gyanús|adjective|DYO-noosh|suspicious|Ez nekem gyanús.|This seems suspicious to me.
felfedez|verb|FEL-feh-dez|to discover|Felfedeztem egy jó kávézót.|I discovered a good café.
hagyomány|noun|HO-dyo-mahny|tradition|Ez családi hagyomány.|It's a family tradition.
szomjas|adjective|SOM-yosh|thirsty|Szomjas vagy?|Are you thirsty?
bögre|noun|BUG-reh|mug|Kérek egy bögre teát.|I'd like a mug of tea, please.
elveszít|verb|EL-veh-seet|to lose|Elveszítettem a kulcsomat.|I lost my key.
valószínűleg|adverb|VO-loh-see-new-leg|probably|Valószínűleg otthon maradok.|I'll probably stay home.
siker|noun|SHEE-ker|success|A koncert nagy siker volt.|The concert was a great success.
udvarias|adjective|OOD-vo-ree-osh|polite|Mindig udvarias az idősekkel.|He is always polite to older people.
dicsér|verb|DEE-chayr|to praise|A tanár mindig dicséri a diákjait.|The teacher always praises her students.
hó|noun|hoh|snow|Esik a hó.|It's snowing.
fáradt|adjective|FAH-rott|tired|Túl fáradt vagyok a főzéshez.|I'm too tired to cook.
időjárás|noun|EE-dur-yah-rahsh|weather|Milyen az időjárás nálatok?|What's the weather like where you are?
kipróbál|verb|KEE-proh-bahl|to try out|Szeretnék kipróbálni valami újat.|I'd like to try something new.
remény|noun|REH-mayny|hope|Mindig van remény.|There is always hope.
`,
fr: `
dépaysement|noun (m)|day-pay-eez-MAHN|the feeling of being somewhere unfamiliar|J'ai adoré le dépaysement pendant ce voyage.|I loved the change of scenery on that trip.
se débrouiller|verb|suh day-broo-YAY|to manage, to get by|Je me débrouille en espagnol.|I get by in Spanish.
bouleverser|verb|bool-vehr-SAY|to shake deeply, to turn upside down|Cette nouvelle a bouleversé toute la famille.|The news shook the whole family.
épanoui|adjective|ay-pahn-WEE|fulfilled, thriving|Elle est épanouie dans son travail.|She is thriving in her work.
astucieux|adjective|ah-stew-SYUH|clever, resourceful|C'est une solution astucieuse.|It's a clever solution.
quotidien|noun (m)|koh-tee-DYAN|everyday life|La musique fait partie de mon quotidien.|Music is part of my everyday life.
chuchoter|verb|shew-shoh-TAY|to whisper|Elle chuchote pour ne pas réveiller le bébé.|She whispers so as not to wake the baby.
éphémère|adjective|ay-fay-MEHR|short-lived|Le bonheur est parfois éphémère.|Happiness is sometimes short-lived.
flâner|verb|flah-NAY|to stroll without a goal|J'aime flâner dans le vieux quartier.|I like to stroll around the old neighbourhood.
malentendu|noun (m)|mal-ahn-tahn-DEW|misunderstanding|C'était un simple malentendu.|It was a simple misunderstanding.
désormais|adverb|day-zor-MEH|from now on|Désormais, je me lève tôt.|From now on, I get up early.
averse|noun (f)|ah-VEHRS|a sudden rain shower|Une averse nous a surpris.|A shower caught us by surprise.
chaleureux|adjective|shah-luh-RUH|warm, welcoming|Merci pour votre accueil chaleureux.|Thank you for your warm welcome.
grignoter|verb|green-yoh-TAY|to snack, to nibble|Il grignote devant la télé.|He snacks in front of the TV.
pourtant|adverb|poor-TAHN|yet, and yet|Il est tard, pourtant je n'ai pas sommeil.|It's late, yet I'm not sleepy.
coquelicot|noun (m)|kohk-lee-KOH|poppy|Le champ est plein de coquelicots.|The field is full of poppies.
frileux|adjective|free-LUH|sensitive to the cold|Je suis frileuse, je garde mon manteau.|I feel the cold, so I'm keeping my coat on.
apprivoiser|verb|ah-pree-vwah-ZAY|to tame|Il a apprivoisé un renard.|He tamed a fox.
lueur|noun (f)|lew-UHR|glow, glimmer|Il reste une lueur d'espoir.|There is still a glimmer of hope.
bricoler|verb|bree-koh-LAY|to tinker, to do odd jobs at home|Mon père bricole tous les week-ends.|My father does odd jobs around the house every weekend.
inattendu|adjective|ee-nah-tahn-DEW|unexpected|J'ai reçu une visite inattendue.|I had an unexpected visit.
carrefour|noun (m)|kar-FOOR|crossroads, intersection|Tournez à gauche au carrefour.|Turn left at the intersection.
s'émerveiller|verb|say-mehr-vay-YAY|to marvel|Les enfants s'émerveillent devant la neige.|The children marvel at the snow.
têtu|adjective|teh-TEW|stubborn|Mon frère est têtu comme une mule.|My brother is stubborn as a mule.
dépanner|verb|day-pah-NAY|to help someone out of a jam; to repair|Merci de m'avoir dépannée hier.|Thanks for helping me out yesterday.
veilleuse|noun (f)|vay-UHZ|night light|L'enfant dort avec une veilleuse.|The child sleeps with a night light.
sournois|adjective|soor-NWAH|sly, underhanded|Il a un sourire sournois.|He has a sly smile.
d'emblée|adverb|dahm-BLAY|right away, from the start|Elle m'a plu d'emblée.|I liked her right away.
gaspiller|verb|gas-pee-YAY|to waste|Ne gaspille pas l'eau.|Don't waste water.
ébloui|adjective|ay-bloo-EE|dazzled|J'étais éblouie par le soleil.|I was dazzled by the sun.
brouillard|noun (m)|broo-YAR|fog|On ne voit rien dans le brouillard.|You can't see anything in the fog.
s'attarder|verb|sah-tar-DAY|to linger|Nous nous sommes attardés au café.|We lingered at the café.
souple|adjective|soopl|flexible|Mon horaire est assez souple.|My schedule is fairly flexible.
rangement|noun (m)|rahnzh-MAHN|tidying up; storage|J'ai fait du rangement ce matin.|I did some tidying up this morning.
jadis|adverb|zhah-DEESS|long ago|Jadis, un moulin se trouvait ici.|Long ago, a mill stood here.
dévaler|verb|day-vah-LAY|to race down|Les enfants dévalent la pente en luge.|The children race down the slope on sleds.
soulagé|adjective|soo-lah-ZHAY|relieved|Je suis soulagée de te voir.|I'm relieved to see you.
étincelle|noun (f)|ay-tan-SELL|spark|Une étincelle a suffi.|One spark was enough.
accueillir|verb|ah-kuh-YEER|to welcome|Ils nous ont accueillis à bras ouverts.|They welcomed us with open arms.
douillet|adjective|doo-YEH|cosy, soft|Ce lit est vraiment douillet.|This bed is really cosy.
racine|noun (f)|rah-SEEN|root|L'arbre a des racines profondes.|The tree has deep roots.
deviner|verb|duh-vee-NAY|to guess|Devine qui j'ai vu !|Guess who I saw!
maladroit|adjective|mah-lah-DRWAH|clumsy|Je suis tellement maladroite !|I'm so clumsy!
crépuscule|noun (m)|kray-pewss-KEWL|dusk|Nous sommes rentrés au crépuscule.|We came home at dusk.
davantage|adverb|dah-vahn-TAHZH|more|Il faut dormir davantage.|You need to sleep more.
ravi|adjective|rah-VEE|delighted|Je suis ravie de vous rencontrer.|I'm delighted to meet you.
écureuil|noun (m)|ay-kew-RUH-yuh|squirrel|Un écureuil traverse le parc.|A squirrel is crossing the park.
ressentir|verb|ruh-sahn-TEER|to feel (an emotion)|Je ressens une grande joie.|I feel great joy.
fainéant|adjective, noun|feh-nay-AHN|lazy; a lazy person|Il est trop fainéant pour cuisiner.|He's too lazy to cook.
rive|noun (f)|reev|bank, shore|Nous marchons sur la rive du fleuve.|We are walking along the river bank.
améliorer|verb|ah-may-lyoh-RAY|to improve|Je veux améliorer mon français.|I want to improve my French.
quasiment|adverb|kah-zee-MAHN|almost, practically|Le travail est quasiment fini.|The work is almost finished.
savoureux|adjective|sah-voo-RUH|tasty, full of flavour|Ce plat est savoureux.|This dish is full of flavour.
tournesol|noun (m)|toor-nuh-SOL|sunflower|Van Gogh a peint des tournesols.|Van Gogh painted sunflowers.
rater|verb|rah-TAY|to miss; to mess up|J'ai raté mon train.|I missed my train.
enneigé|adjective|ahn-neh-ZHAY|covered in snow|Les toits sont enneigés.|The roofs are covered in snow.
défi|noun (m)|day-FEE|challenge|C'est un beau défi.|It's a great challenge.
se régaler|verb|suh ray-gah-LAY|to thoroughly enjoy, especially food|On s'est régalés !|It was delicious, we loved it!
bienveillant|adjective|byan-vay-YAHN|kind, caring|Elle a un regard bienveillant.|She has a kind look in her eyes.
échouer|verb|ay-shoo-AY|to fail|Il a peur d'échouer.|He is afraid of failing.
coup de foudre|noun (m)|koo duh FOODR|love at first sight|Entre eux, ce fut le coup de foudre.|For them, it was love at first sight.
pétiller|verb|pay-tee-YAY|to sparkle, to fizz|Ses yeux pétillent de malice.|Her eyes sparkle with mischief.
`
};
