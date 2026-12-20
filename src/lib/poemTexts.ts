/**
 * The 44-poem collection, as text, so a reader can read a poem on the page
 * instead of opening a document.
 *
 * Taken from the collection's own files in the shared Drive folder: poems 36
 * to 42 carry a real text layer, the rest are page images read with Tesseract
 * (English, plus Tamil for poem 23). Line breaks and the stanza gaps are the
 * document's own, measured from each page's line positions; only the file's
 * own head (number, repeated title, byline, date footer) is removed. Nothing
 * is reworded, respaced or added.
 */
export const poemTexts: Record<number, string> = {
  1: "Once you were there,\nI hoped it would stay longer.\nBut you liked someone else.\nAnd now I'm left all alone.\n\nI loved you like an idiot.\nAt the end, I'm still an idiot.\nIt sounds funny, but it's not.\nBecause that is how I feel.\n\nThe way I saw you,\nWas different from yours.\nEven though I still love you,\nBut I know you dont.\n\nMy life is like the Autumn season.\nI always try to hold you stronger.\nBut as the days go by, you'll just fly away.\nIt's just me alone at the end.",
  2: "Life was unruffled.\nWhen we were friends.\nBut now I'm scared of\nmisplacing our bond.\n\nI liked you.\nAnd you liked me too.\nBut I'm afraid,\nOf losing you.\n\nPeople do reassess,\nBut I don't think you would.\nThe angst in me does\nMaking me jaundiced.\n\nI love you to the core,\nAnd I know you love me more.\nPlease don't leave me here alone.\nI want you for evermore.",
  3: "Look at those eyes.\nThey look like oceans.\nWhere I got enchanted,\nAnd fell for it.\n\nThose pleasing smiles of yours,\nRestored me back to life.\nWith a little wish,\nThat you would be mine.\n\nThe way you treated me\nI felt like I was new to this world.\nThe way you held my hands,\nDamn, I died of joy.\n\nAll those walks and talks\nWere all that I required.\nTo be myself and cheerful,\nAnd it felt like therapy.\n\nYou were harsh at times,\nBut I'm sure you had reasons.\nIt did weaken me, but it's fine.\nSince you are my love.",
  4: "You were the one.\nWho remained with me.\nThe one who is concerned\nAbout me all these times.\n\nThe times I cried,\nThe times I laughed\nIt was just you.\nWho recognised me.\n\nYes, I'm missing you,\nBut it's alright.\nTill our affection stays\nForever and everlasting.\n\nEverything felt like a dream.\nOur bond is so valuable.\nWe must safeguard it.\nTo demonstrate friendship.",
  5: "It's been years,\nI've misspended.\nAnd then I found you,\nYes, it's you, my friend.\n\nWe have been together.\nFor many years now.\nAnd that's the only thing\nI've done the best in my life.\n\nYou guys cheer me up.\nWhen I'm sad and happy.\nI hope this happens forever.\nUntil the day we die.\n\nEven if we are far apart,\nWe are still close friends.\nYou guys are everything.\nFor me to live my life.",
  6: "Under the dazzling night sky,\nWith a yellowish moon so high.\nAll of us with a great smile,\nFor each and every mile.\n\nEach time the waves hit our feet,\nAll the sweet moments we had\nCherished into my mind,\nOf all the things we went by\n\nTime is very valuable.\nEspecially when I'm with you guys.\nThose portraits we took for our memories\nIt says how the times advance so fast.\n\nThe things we said to each other,\nTo make everyone smile.\nFelt like there was no sadness,\nBut full of happiness and joy.\n\nThose were the little moments.\nWhich I needed to be happy.\nFor being blessed with you guys, and\nIt feels like I'm enchanted by our friendship.",
  7: "Oh, look, there are trees.\nWith such a beautiful flower,\nIt gives us air and a cool breeze.\nIf not, life would be worsen.",
  8: "A guy who was my friend\nWho behaved well,\nSpoke very friendly. At the end,\nBetrayed me behind my back.\n\nThe one who said\nHe has lots of insecurities.\nNow became one of my\nBiggest insecurity.\n\nI thought he was a good type,\nThe one who doesn't cheat.\nBut in the end, I was all wrong.\nI should have never trusted him.\n\nMy life is downshifting,\nWith all the stuff.\nBut I have that one friend,\nWho is trustworthy at anything.\n\nTo be honest,\nI've learned something,\nThere are only a few true people.\nPlease don't let them go.",
  9: "What if?\nIt was just me.\nAn independent one,\nWith quality emotions.\n\nWhat if?\nThe things,\nWhich made me frail\nNever really happened.\n\nWhat if?\nI was still the same.\nWith a smile on my face,\nAnd kindhearted.\n\nWhat if?\nIt was just us.\nOn ordinary school days,\nWith all the little moments.\n\nBut many things occurred.\nWhich modified me a lot.\nWhich made me isolated,\nAnd emotionless.",
  10: "Oh, again, it's the first page.\nWhich gets totally ignored inevitably,\nEven though it gets ignored.\nIt still sticks to the books.\n\nI still remember the first lines.\nWhich also gets ignored by us,\nRepeatedly bis, but still\nIt stays as a part of the pages.\n\nAnd now it's my life.\nWhich is getting bashed\nBut I'm still here, because\nI'm still a lump in this world.\n\nAfter knowing things\nWe will first cry everything out.\nBut at the end, we would know.\nIt was all a total waste of time.\n\nEverything was fine.\nBut eventually, it all makes sense now.\nEverything just goes off.\nNothing is permanent in this world.",
  11: "Hey, look at those stars!\nWhich has powerful bonds,\nAnd then forms constellations,\nIt looks so beautiful and sparkly.\n\nLikewise, here, it's us.\nWho are linked together,\nAnd formed a beautiful bond.\nWhich wouldn't get detached easily.\n\nAre all these things serendipitous?\nBecause everything feels like deja vu,\nI don't know how everything is going so well.\nBut we hope it will be great forever.\n\nBut what if these are all dreams?\nwhich, when woken up,\nGets vanished away\nWithout any trace of it.\n\nBut I know it isn't a dream.\nBecause it doesn't feel like one.\nEverything that happened\nAre all definitely real, for sure.",
  12: "Those are the colours.\nWhich binds together, and then\nA beautiful background is formed.\nWhich mesmerizes people.\n\nWhich blends together\nAnd forms an\nAmazing shade\nWhich is then visible to us.\n\nWhatever the shade is\nIt has never made itself unattractive.\nAnd we still have a fondness for it.\nBecause it's a piece of art.\n\nHumans are also kind of shades.\nWho are unique in their own way.\nBeautiful, kind, and lovely\nAnd fascinating for other people.\n\nWe humans are pieces of art too.\nEveryone has different talents.\nEveryone are unique and contrast\nAnd we are the future of all.",
  13: "I hate that\nI have to\nMove on and\nHeal from\nThings that\nWere not\nMy fault",
  14: "Do you even know\nHow many times\nYou have saved me\nIn all the ways.\n\nYou are the one.\nWho gave me shoulders\nTo cry on, to lie on\nWhenever I needed it.\n\nYou've always listened\nTo all my stoopid stories,\nListened to each and every word\nWithout any objection.\n\nYou are the one who stayed with me\nSince childhood until now.\nYou always stayed active\nWhenever I needed you.\n\nYou are my world.\nThe world that I needed\nYou've made me understand myself.\nAnd helped me recover.",
  15: "I just wanted this to happen.\nBut I don't think it would.\nAfter all those things,\nIt's so hard for me.\n\nI just wanted you to stay.\nI didn't expect anything more.\nBut because of those silliest thing\nNow everything is upside down.\n\nNow I know I shouldn't\nExpect anything from anyone.\nBecause those are the worst memories\nThat could ever happen.\n\nI thought it would be\nA happy ending\nBut no. Not everything\nWill have a happy ending.\n\nI just wish that\nI could go back to the day\nI met you and\nJust walk away.",
  16: "In notes of melody, emotions take flight.\nA song can heal and inspire.\nIt's lyrics are a hidden story, an art.\nAnd it's rhythm that embraces us.\nWhere we can find our calm and peace.",
  17: "Those are beautiful trees.\nOh wait, do you know what?\nIt can kill us sometime!\nBut it's also useful endlessly.\nIn a good way or bad\nTrees are must to live!\n\nTrees gives us breeze\nBut it can make us freeze.\nIt gives us rain as water\nOr the world would be more hotter.\nWe should plant more trees\nSo that we can all be at ease.",
  18: "I wonder what this is?\nWhy can't I do anything?\nThose eyes are so pretty,\nBrown and bright,\nDrowning me into your ocean.\n\nWhat am I lacking in?\nAm I not good at anything?\nOr did I do something wrong?\nI'm not even able to move on.\nMy mind is mixed up with emotions.\n\nCan I get a warm hug?\nJust one is enough.\nMy life is soo stressed right now.\nCan I be happy, normal again?\nI want my happy self back.",
  19: "You think I am a bitch?\nWhen you are the one?\nNow I know what you really think,\nWhen you and your friends were\nThe main root cause of this problem.\n\nI guess it was my fault\nTelling you how I feel.\nNow it feels like I'm the main reason,\nWhen I am not the actual reason\nFor this hurtful thing.\n\nI guess this is the end of us,\nThe end of a 5-years journey.\nWhich I thought would go great,\nBut didn't go as I dreamt.\nSorry, Thankyou, Bye.",
  20: "It's you sitting in here,\nWaiting for 11:11\nJust to pray for him,\nTo get back together.\n\nIt's him in that green shirt,\nSo calm as usual.\nDying to be with her\nBut giving up as if it's over.\n\nIt's them who have suffered,\nTogether and apart.\nMay all the bad things disappear.\nAnd get some faith in yourself.\n\nIt's me who told her,\nThat he still loves you,\nBut she couldn't believe it,\nBecause of that one word he had used.\n\nIt's you here again now,\nWanting to be with him,\nIt's 25th of December,\nYou're still wishing for the same.",
  21: "It was her birthday,\nDressed up in full black,\nSitting on the terrace and\nLaughing together.\n\nIt was his own ring.\nJust like it was made for her,\nHe gave it to her as a gift of love,\nIt looked perfect on her.\n\nIt was during a mock test.\nHe was sitting near her.\nHis eyes locked with hers.\nIt was perfect eye contact.\n\nIt was on a field trip.\nSitting on different buses,\nHe gave her small gifts,\nWhich made her day better.\n\nIt is today,\nHe gave her an earring,\nShining and sparkly\nAnd suited her very well.\n\nThere were little fights,\nThat had occurred between them,\nBut they understood each other,\nNow they are happily together.",
  22: "When was it?\nWas it on the 6th or 11th?\nOris it just Deja Vu?\nYou are someone that I love.\nBut not loved back.\n\nWhy do people always leave?\nWhen I need them the most.\nWhy don't people please like me?\nThe way I like them?\nIt feels like something one-sided.\n\nAm I just a playdoll?\nJust being played,\nPlayed with my feelings.\nOr is it me falling?\nFalling for the wrong person?\nDid I hurt you??\nAll I did was love you.\nWhen did I lose myself?\nTo a person like you.\nWhen did I lose my heart?\n\nThinking about you\nCan make me cry,\nEven though we were nothing,\nI'm not able to erase you from my heart.\nWhen will you go away?",
  23: "நீ என்னை திரும்பி பார்க்கும் பொழுது\nஇந்த நிமிடம் நிற்கும்மா என்று தோன்றும்.\nஉன் கண்கள் ஒரு மாயக்கடல்,\nஉன் கண்களை விட்டு நான் எப்படி விலக?\nவேறொரு பெண் உன் பக்கத்தில் இருந்தால்\nஎன் நெஞ்சம் என்னைக் கொல்லுதே.\nஉன்னை மறக்க முடியுமா?\nஎன்று உள்ளம் கேட்கிறதே,\nஅதற்கு பதில் அழைப்பாயா?\nஒவ்வொரு கண் தொடர்பும் ஒரு கலை,\nஅதுவும் தொடருமா?\nஇது என்ன என்று புரியவில்லை,\nஏன் நடக்கிறது என்று தெரியவில்லை.\nநான் உன்னை ஏன் பார்த்தேன்?\nநீ ஏன் இப்படி செய்கிறாய்?\nஉன்னை பார்க்கும் பொழுது எல்லாம்\nஎன்னை அறியாமல் என் உதட்டில்\nஒரு சிரிப்பு உருவாகும்.\nஉனக்காக நான் எவ்வளவு தான் அழுவேன்?\nஉனக்கு என்னை பற்றி எப்பொழுது தான் புரியும்?\nபுரிய வரும்மா? இல்லை என்றால் அவ்வளவுதானா?",
  24: "I look back at my footprints,\nWhich showed my progression.\nA better one indeed,\nLearning how a life proceeds.\n\nKnow that yesterday isn't tomorrow.\nThe past chapter is closed,\nA new one might start soon.\nPut on a smile and go.\n\nTrue colours comes out\nWhen a problem arises.\nA sudden courage appeared to solve\nThose one by one, it brought peace.\n\nHeart untangled from the ties\nWhich were knotted very tightly.\nUnraveled one after another,\nTill the heart was set free.\n\nNow, a happier era has just begun.\nWhere people I trust are around me,\nJovial and sprightly,\nWhich makes me persist freely.",
  25: "It was when I was waiting,\nWaiting near a signal, which was\nTuring red, yellow, and then green,\nThe colours were changing, but the world\nwasnt.\n\nThe shades of nature were once so bright.\nWhich looked like a landscape painting.\nA part of my heart bloomed\nLike a flower that blooms every day.\n\nThe green garden, which was full of peace\nIs now a dried brown garden with no leaves\nBut I'm trying to change that garden\nSo that it could look as beautiful as it was.\n\nI can't waste my time writing poems\nOn you, just to know it's all delusional.\nMy eyes felt so heavy, filled with water\nWhich would fall anytime.\n\nThis book was my most favorite one.\nEven though I knew this is the last page,\nWhy am I not able to close the book?\nBut you were my most beautiful journey.\n\nI said I had moved on, but\nThere is still a place in my heart\nWhich is still hoping that\nYou would come back to me soon.\n\nThe memories of past\nAre the stories for the future.\nThe one that had no ending\nBut of endless joy and pain.\n\nIt felt like an ocean wave,\nMoving back and forth.\nThe sound of the breeze\nWas a bit unstable from usual.\n\nEven if it was just that one dream,\nIt felt so real to me.\nWhat if it had happened in real life?\nWould it have been the best?",
  26: "Now I see your true self.\nAll those pretty ugly lies\nPushed towards me, for you\nTo escape has worked out really well.\nIt is a success on your side.\n\nThe feeling of collywobbles\nAre now totally gone\nTo a place where it can't come back.\nThe cingulomania I had\nHas now been destroyed.\n\nThis would be my last poem,\nWhich is all about you.\nIt's so weird that in my cosmos\nIt says user not found.\nYeah, you have vanished.\nThe group that we created\n\"Don't Forget Us\" is now forgotten.\nThe book that I wasn't able to close\nIs now closed and burned,\nThe past has now become the real past.\n\nYou hated me for a silly reason\nWithout knowing the truth.\nBut still, you acted so close to me.\nWhich makes me feel wasted,\nIt's a lesson which I've learnt now.\n\nIf karma is real, for sure\nYou will feel the pain I've gone through,\nYou would surely feel sorry for me.\nNow I'm putting on a full stop\nTo a horrible past of mine.",
  27: "Why do I still cry for you?\nWhen I tell myself it's all over.\nI wonder if this is myself.\nBecause I don't feel like so.\n\nEvery time I do something\nIt reminds me of the times\nWhich I spent with you,\nIt feels so miserable.\n\nWas that some kind of punishment?\nI suffered just for you.\nBut all those went worthless\nBecause you never cared about them.\n\nWas it those moments\nThat I should regret doing?\nOr should I be happy that\nI got to know about you?\n\nI don't feel confident about myself\nBecause of the things you've done.\nThe voice of yours,\nEchoes throughout my head.\n\nThe way I feel now\nIt is like a fragment of love.\nI'm letting things go as\nMourning's embrace.\n\nI'm scared, what if we meet again?\nWhat will happen if that happens so?\nWill I fall for you again or\nWill I hate you even more?",
  28: "The spring that lasted longer\nHas been lost now.\nThe yellow world\nIs now black and red.\n\nThere was a day when you said\n\"I'll never leave your side.”\nBut now, what happened?\nWhy couldn't I find you?\n\nI guess the old version of you\nHas been deleted for me,\n\"Only for me\" and no one else,\nIt's getting hard to breathe.\n\nPeople evolve over time.\nAnything I love, I lose.\nAnd it's just me at the corner\nCrying for your loss.\n\nAre we really over? Why was I\nThe only one who puts in effort?\nI guess I was nothing, but\nJust a use-and-throw thing.",
  29: "Why are you confusing me?\nWere all those butterflies fake?\nWas that just for attention?\nOris it really love?\n\nWhy did you come behind me?\nWhy did you make me fall for you?\nWere all those just for fun?\nOr was it to make me heartbroken again?\n\nWere all those eye contacts fake?\nShould I ignore you?\nShould I leave you alone?\nOr should I love you more?\n\nWill you come back to me?\nWill you still look at me if I don't?\nWould I be able to leave you?\nOr am I going to suffer just like in the past?\n\nWhy is it always this ending?\nWhy couldn't I be happy?\nWhy is it always the downfall?\nOris it just my fate?",
  30: "Those mixed feelings that you're showing me,\nAre those green or red?\nIs this gonna to be my chapter?\nOr again and omitted chapter?\n\nYou know I've fallen for you.\nAnd I know that your friends tease you.\nIt's kinda good seeing you with me\nBut please don't walk away.\n\nYou said you had a Panda,\nIt was a secrery you maintained\nWhich only you and Panda knew.\nWhy am I not your Panda?\n\nSo I guess this is also an omitted chapter\nIn which I was the main character.\nBut we're friends now, sharing pictures,\nAnd my tears shedding for you.\n\nYou sent me\nGirl, why can't you wait?\nAnd then I sent you\nI know that you're worth it, I can't walk away.\n\nBut what if that girl isn't supposed to be me?\nBut its your Panda.\nThat's painful to hear your madly in love\nWith someone who is hot me.\n\nYet another one-sided love\nWhere only my part will get damaged.\nBut one day you'll get to know my feelings\nAnd that's your day to destroy my love.",
  31: "On October 1, 2022\nIt was our first conversation.\nBy the next day\nWe were there for each other.\n\nYou were my boyfriend.\nFor those whole seven damn months.\nIt went really well, and we were happy.\nThat's when I learned what love was.\n\nAll those small things you did\nIt made me escape reality.\nI forgot everyone else\nWhen I was with you.\n\nIt was that day.\nWhen I kissed that little canvas,\nIt made you really jealous\nOf that cute little board.\n\nAll those silent cryings,\nAnd stressful day and night\nThey were so brutal and painful.\nWhich I couldn't share out.\n\nYou made me so sad\nBy talking badly about my close ones\nWhich made me really mad.\nAnd I didn't want that.\n\nYou were the one who asked me\nFor a breakup on that night,\nBut when I said okay\nYou begged me not to leave.\n\nThe day we broke up,\nIt was the turning point for us.\nI realized the sad reality,\nForever is an illusion.",
  32: "I wonder, what you are?\nAttraction? Or love?\nMy friends said it's an attraction.\nBut for me, it's unexplainable.\n\nI never saw you with the wrong intentions,\nI just adored you. To be honest,\nI don't even know what I'd do\nIf you had accepted my love.\n\nBut a part of me\nWas longing for the lost love.\nWhich I think I wouldn't be able to find\nBecause no one else can fit in that place.\n\nI knew you had someone.\nBut my heart told me to wait.\nI was hoping at least you'd be the one.\nBut no, you aren't the one.\n\nWas my life meant to be like this?\nBecause nothing happens the way I want.\nIt's like I've lost my power.\nPower of getting back love.",
  33: "Do you know how it feels to be\nNo one's first priority?\n\nThe feeling of being alone\nWhile your friends are falling in love.\nThe time when you needed support\nBut no one was there to.\nThe anxiety of being accused\nWhen you did nothing wrong.\nThe fear of getting rejected\nBy the one you love.\nThe pain of getting backstabbed\nBy your very close ones’.\nThe times when you cried\nBut no one really cared about it.\nThe way you felt lonely\nOn every class break.\nThe fear of losing your best friend\nBecause of another person.\nThe feeling of getting famous\nFor things that were not true.\nThe sadness that comes when\nNo one feels like themselves.\nThe thought of accepting your fate\nBecause nothing is going to change.\nThe way you feel depressed\nBecause of another person.\nThe time when you did things\nFor others, but it's all wasted.\nThe pain that you felt in your chest\nWhen all these things happened.\n\nAnd you know what?\nThose are signs telling you\nTo live for yourself\nAnd not for others.",
  34: "There is always that person\nWho is the most important after parents.\nThe one who thought us everything\nAnd made us who we are now.\nThe art of being a teacher\nIs like eternity.\nThe endless joy of progressions,\nIs the ecstasy of both.\nThey are the God's\nWho transforms us into the best one's.\nMakes us prove ourselves.\nAnd be proud of oneself's.\nFor me, it's my master.\nThe one who made me realize who I am\nAnd what my potential is.\nThe one who thought me my interest\nAnd made me the best in it.\nThe happiness I get out of it\nIs another level of exuberance.\nI like my hobby, more like passion,\nIt gives life to me.\nThank all the teachers\nWho helps you through your works.\nThey are wonderful for who they are.\nBecause learning is as important as oxygen.",
  35: "Once the right time comes\nYou will be my prince charming.\nThe one who will love me\nWholeheartedly.\n\nAnd there I will be trapped,\nTrapped in this world\nWhere you will be my bait,\nA beautiful bait of mine.\n\nThe bait where I can't escape anymore\nA vision of the future in your eyes.\nThe scenery of us together\nMakes my eyes tear out of happiness.\n\nI'll definitely wait for you to come,\nTo be the one for you, only you.\nWith a family of our own\nAnd a happy ending.",
  36: "It's the last week of our schooling. \nThe beginning of the future is here now. \nThe part where everyone knows their own value \nAnd moves on with a courage in their mind. \n\nThe happy moments and the sad ones  \nHas been captured in my life. \nThe more I've learned, the more it stayed  \nWith a beautiful impression of it. \n\nThe bond which was created over time  \nWere all pretty and cozy. \nMy friends have become my family, \nEven my family sees them as our family. \n\nFifteen years of this journey  \nWith all the ups and downs \nHas now come to an end \nWith a fresh start, with a good heart. \n\nThe memories I've had both in LIS and in AMPS  \nThey are now a part of me that lasts forever. \nWhen I think of them, a tear rolls down. \nThen I put on a smile and say thank you and goodbye.",
  37: "I saw you as her friend,  \nBack then we were not so close. \nAt those lonely moments on the bus \nYou made me laugh. \nThanks to those exams \nWhich made us meet each other. \nThe moment I write this  \nI know that I might have fallen for you. \nNot because of your biceps nor your abs \nBut for the words you've said \nYour words are what melted me \nThose words no one else told me. \nI might not have the guts to send you this \nBut you asked me to write you a poem \nAt least I fulfilled your wish a bit. \nI don't want this little crush thing to get bigger  \nMaybe because I don't want to face rejection again. \nI know this won't work between us. \nBut my heart doesn't really listen to my words. \nLittle did I know \nI'm going to get shattered again.  \nBut I at least want this friendship to last.  \nWhen you talk about other girls \nIt's hard, yeah, but it's fine \nAs long as you are happy. \nWe talk goofy and shitty all day, \nYou are someone soo close to me yet far away \nBut what is this feeling even called? \nPlease set me free \nFrom this love trap...",
  38: "Oh, all those moments \nwhen I held your hand, \nwalked together, stared at each other, \nthey felt like a fairy tale. \n\nOh, I'm losing my mind, \ncould you please help me find \nif I'm really not your kind? \nBut I wish I'm on your mind. \n\nOh, wanting to be loved \nfeels like a crime. \nIt's suffocating me, \nI'm losing all my time. \n\nOh, the day you kissed me, \nyou made me feel alive. \nBut then you gave me a jolt \nwith a little tint of hope. \n\nOh, all your touches \nmake me remember all those hisses. \nLord, your kisses... \ncan I be your Mrs.? \n\nOh, all my silly fights, \nI'm sorry for taking them to such heights. \nAll I wanted was reassurance, \nbut why am I never getting it? \n\nOh, I would give myself to you, \nI would do whatever to make you mine. \nBut I guess you don't really need me, \nand that's making us stand in separate lines. \n\nOh, silly me thinks we're still one, \nbut I still wonder what we are. \nOh wait, the real question is: \nis there a \"we\", \nor am I imagining us?",
  39: "There is a silence \njust before a forest remembers it was once an ocean. \n\nNot quiet \nno, \nmore like the pause in a lung \nwhen the world forgets how to breathe. \n\nI heard it today. \n\nIt was hiding between the honk of traffic \nand the stubborn hum of a ceiling fan, \nfolded neatly \nlike a letter no one dared to open. \n\nInside it, \nthe Earth was clearing its throat. \n\nNot to shout. \nNever to shout. \nIt has learned \nwe only listen to explosions. \n\nInstead, it whispered \nthrough the cracked lips of dry rivers, \nthrough leaves rehearsing their final fall, \nthrough a mountain that sighed \nand called it erosion. \n\n“Do you remember me \nbefore you named me resource?” \n\nI tried to answer, \nbut my voice came out shaped like plastic. \n\nIt asked again, softer this time, \nlike a mother asking a child \nwhy they’ve forgotten her face. \n\n“Do you remember \nwhen your footsteps were apologies, \nnot ownership?” \n\nSomewhere, \na glacier loosened its grip on time. \nSomewhere, \na fish swallowed a sky made of oil \nand mistook it for night. \n\nI wanted to say \nwe didn’t mean to become this loud, \nthis heavy, \nthis endlessly taking thing \n\nbut even that felt like theft. \n\nBecause meaning well \nhas never planted a tree. \n\nThe Earth did not accuse me. \nThat would have been easier. \n\nInstead, \nit showed me a seed. \n\nJust one. \nNo speeches, \nno punishments, \nno apocalypse rehearsals— \n\njust a quiet insistence: \nbegin again. \n\nAnd in that moment, \nI understood something terrifying \n\nThe Earth does not need saving. \n\nIt needs remembering. \n\nAnd we— \nwe are the ones \non the brink of forgetting \nhow to belong to it. \n\nSo tonight, \nI will sit with the silence again. \n\nNot to write. \nNot to fix. \nNot to perform hope \nlike it’s a borrowed costume. \n\nBut to listen \nuntil my heartbeat \nlearns the language of soil. \n\nUntil my breath \nstops sounding like ownership. \n\nUntil I can answer \nwithout plastic in my mouth.",
  40: "My mom, \nshe still asks me \n\"Are you guys still fighting? \nWhy is there an ego between you guys?\" \n\nOh dear, \nwhat do I tell her? \nHow do I tell her? \n\nHow do I tell her \nthat you asked me \nnot to say hi, \nnot to say bye \nwhen we meet in real life? \n\nHow do I tell her \nthat we are supposed to walk past each other \nlike strangers, \nwhen once, \nyou made me feel home? \n\nIt's so cruel \nthat I have to keep my tears inside, \nswallow every word, \nand pretend that nothing really matters. \n\nWhy is there a restriction for everything? \nWhy can't I simply say \nthat I miss you? \n\nOh good... \nHow are you able to walk with another girl? \nLike nothing really happened... \n\nWas I really \njust another speck of dust \nfloating through your life? \n\nLook at you being all happy \nwith everyone you wanted around you. \n\nBut what was I? \nWas I that easy to forget? \n\nPlease teach me how to move on, \nbecause \nI think you have succeeded in your part. \nMeanwhile, \nI miserably failed mine. \n\nWhy is it so hard \njust for me? \n\nWhy do you have to leave? \nWhy did you leave me this soon? \n\nAnd why am I still here, \ntrying to find my way back \nto a place \nthat only existed \nwhen you were in it? \n\nHow do I look at you \nlike I never knew you, \nwhen I still remember \nhow it felt \nto be known by you?",
  41: "It began with a handshake beneath the Chennai rain, \na girl in yellow, a boy dressed in black, \none umbrella sheltering two strangers, \nand a name you gave me, \nYellow Girl, before I knew I would become her. \n\nWe walked from ZOHO to KFC as the world disappeared, \ntalking about everything, saying almost nothing, \nand somewhere between the rain and the railway tracks, \nmy heart mistook coincidence for destiny, \nand called it love. \n\nYou became the seat I searched for in every room, \nthe hand I reached for while crossing every road, \nthe voice that stayed awake with me till morning, \nthe boy who made ordinary days feel infinite, \nwithout knowing I was making you my universe. \n\nThen came Chitlapakkam Lake, \nyour hand around my waist, my first kiss beneath the sky, \nand for a moment, I believed firsts were prophecies, \nthat the first person to open your heart \nwould be the person who stayed. \n\nI went to your home with borrowed excuses, \na project, a drafter, anything that sounded believable, \nwhen all I really wanted was your arms around me, \nmy hands around your neck, yours around my waist, \nand the world becoming quiet inside that hug. \n\nI lied to my parents just to find my way to you, \ndressed my longing in excuses they would believe, \nwhile you dressed your meetings with her in lies of your own, \nI was breaking rules just to be beside you, \nyou were breaking my trust to be beside someone else. \n\nYou were my safest place, \nwhich is perhaps the cruelest paradox of all, \nbecause the place where I learned to feel protected \nbecame the place from which I learned \nhow fragile protection can be. \n\nThere was a scent that belonged only to you, \nunexplainable, addictive, strangely comforting, \nand whenever I held you, kissed you, or simply stood near, \nit quieted every worry inside me, \nas though my heart knew your presence before I did. \n\nI wanted hands, you gave me hunger, \nI wanted forever, you gave me moments, \nI wanted to be chosen, not merely wanted, \nyet I kept mistaking physical closeness for love, \nbecause even a fragment of you felt better than absence. \n\nYou took my first kiss, my first touch, my first surrender, \nnot because they were stolen, but because I trusted you, \nI placed pieces of myself into hands I thought were home, \nand when you left, I called those pieces lost, \nas though love could possess what it once received. \n\nYou told me I wasn't your type, \nthat my body was not the shape you desired, \nand suddenly I began measuring my worth \nagainst every girl who stood beside you, \nforgetting that beauty was never meant to be a competition. \n\nOrange Cat became a shadow between our sentences, \nother girls became ghosts inside my jealousy, \nand every hand you held that wasn't mine \nmade me wonder whether I was ever the one, \nor merely the road back to someone else. \n\nI was your Yellow Girl, \nand now she is your Orange Cat, \ntwo colours carrying two different histories, \nwhile I stand between them wondering \nwhich colour I was supposed to be. \n\nMaybe I was loved, maybe I was useful, \nmaybe I was only a chapter you never meant to keep, \nmaybe I was just a shelter until you found your home, \na place to rest until your heart found somewhere else, \nand perhaps the cruelest thing is that I may never know. \n\nThe soup of the soup of the soup of the duck, \nhow many times can something be used before it loses its \nmeaning? \nI wonder if I was ever the meal, or merely what was left, \na passing taste in a story you were never hungry to finish, \nwhile I mistook every little piece of you for love. \n\nWas I your home, or merely your shelter, \na place to rest before you found your way elsewhere? \nI made a home of every piece of you, \nwhile you were only passing through mine, \nand I never knew the difference until you left. \n\nYou moved on like time had forgiven you, \nwhile I remained where you left me, \nlearning that the heart has no calendar, \nthat knowing someone is wrong for you \ndoesn't teach the soul how to stop wanting them. \n\nWas none of the pain I carried ever visible to you, \nthe pieces of myself I gave that I had never shown before? \nI gave you what I could never give another, \nyet you look through me now as though I were a stranger, \na dead ghost wandering through a life where I once belonged. \n\nAnd now I watch you laugh with someone else, \nyour hands finding hers as though they were always meant to, \nwhile I wonder how your effort went from nothing to \neverything, \nhow you became capable of giving her \neverything I spent my heart begging you for. \n\nI wanted one last birthday with you, \none ordinary day, a movie, a walk, your hand in mine, \none last wish from the boy who once called me Yellow Girl, \nbut some dreams are not broken by tragedy, \nthey simply never get the chance to exist. \n\nSo I will carry the rain, \nthe train, the lake, the black shirt, the yellow, \nthe first kiss, the last hug, the impossible questions, \nand the boy who was once my safest place \nand became my hardest goodbye. \n\nPerhaps love is not always possession, \nperhaps some people arrive only to reveal \nhow deeply we are capable of feeling, \nand perhaps losing you is not losing myself, \nbut finally learning where I end and you begin. \n\nBecause before you called me Yellow Girl, \nI was Thanishka, and I will be after you too, \nyou may have touched my firsts, \nbut you do not own my becoming, \nand I am still here.",
  42: "I walked around again and again,  \nCounting new faces one by one.  \nBut then I went back to those moments  \nWhen I was one of them.  \n\nThe terror of those people circling around me.  \nNow I know your cycle,  \nAnd it's never going to be me again.  \n\nAnd I know those chairs are never really permanent.  \nFor all those forgotten footsteps,  \nYou'll remember us, won't you..?",
  43: "Back then while at school\nMy friend and I used to wave at people from bus.\nToday while going back to home from college\nI saw few kids waiting in their bus\nWaving their hands to us.\nNo one responded.\nBut I did, the smile in her face\nIt was pure bliss.\nI saw the younger me in her\nIt made my day, probably hers too.",
  44: `Life was never particularly gentle with me.
It gave me days painted in colours I couldn't name,
mornings when the world felt impossibly beautiful,
and nights when even my own thoughts
were too heavy to carry.

There were chapters I wish I could unread,
conversations I wish had ended differently,
people I wish had stayed,
and versions of myself I had to let go of
before I could learn to become someone new.

I have known the kind of happiness
that makes you forget to check the time,
and the kind of sadness
that makes you wish time would stop.

I have questioned my worth,
my appearance, my choices, my place in people's lives.
I have stood in front of mirrors
and struggled to see what others so effortlessly see in me.

I have forgotten how to be kind to myself
on days when the world felt particularly unkind.

But somewhere between all those broken days,
there were people.

People who stayed when I had nothing interesting to say,
who listened to stories I had told a hundred times,
who noticed the silence behind my laughter,
who made ordinary afternoons worth remembering.

People who called me pretty
on days I couldn't bring myself to believe it,
who reminded me that I was capable
when I had almost convinced myself otherwise,
who saw something beautiful in me
even when I was busy searching for everything wrong.

To my family,
thank you for being the place I return to,
for loving me through every version of myself,
even the ones I didn't particularly know how to love.

To my friends,
thank you for turning random days into memories,
for the ridiculous laughter, the endless conversations,
the unexpected hugs, the little reassurances,
and for making life feel less like something to survive
and more like something worth experiencing.

And to every person who has ever made me feel wanted,
included, appreciated, beautiful, or enough,
I hope you know that you have left
little pieces of happiness in places
where I once thought happiness had disappeared.

You probably don't realise
how much your smallest gestures have meant to me.

A message at the right time.
A compliment I remembered for weeks.
A hand reaching out without being asked.
A laugh that interrupted a terrible day.
A simple, "Are you okay?"
when I wasn't particularly good at admitting that I wasn't.

You might have forgotten those moments.
I haven't.

Because while life was busy teaching me
how easily things can fall apart,
you were quietly teaching me
how beautifully people can hold each other together.

And perhaps that is what I want
the last pages of this chapter to remember.

Not just the people who left,
not just the things that hurt,
not just the nights I spent wondering
whether I was ever enough.

But the people who made me feel
that I never had to earn my place in this world.

The people who loved me without requiring perfection,
who celebrated me without competition,
who made room for me at their tables,
in their conversations,
in their photographs,
and in their lives.

I hope I have made you feel
even half as loved as you have made me feel.

I hope I have been a safe place for you, too.

I hope my laughter has found its way into your difficult days,
that my presence has meant something,
that somewhere in your collection of memories,
there is a little piece of happiness
that has my name written on it.

Because I am proud.

Proud of the people I get to call mine.

Proud of the family that raised me,
the friends who grew alongside me,
and every beautiful soul
who crossed my path and decided to stay.

And if someone were to ask me
whether life has been kind to me,
I wouldn't know how to answer.

It has hurt me.
It has surprised me.
It has taken things I thought I couldn't live without
and introduced me to things I never knew I needed.

But it has also given me you.

And somehow,
that makes even the difficult chapters
a little easier to hold.

So here's to every person
who held my hand without knowing I was falling,
who reminded me of my light when I couldn't find it,
who made me laugh until my stomach hurt,
and who loved me in ways
I will probably spend the rest of my life learning to appreciate.

If these pages are ever read again,
I hope they remember this:

I was not just a girl who survived her sadness.

I was a girl who was surrounded by love,
sometimes too distracted by her storms to notice
just how many people were holding umbrellas.

And to all of you,
my people, my home away from home,
my favourite parts of an otherwise unpredictable story,

Thank you for staying.

Thank you for making this life mine.

Thank you for making me feel beautiful.

Thank you for making me feel worthy.

Thank you for giving me reasons to smile
that had nothing to do with yesterday
and everything to do with tomorrow.

I don't know what the next chapter holds.

I don't know which roads we will take,
which photographs we will look back at,
or how many more versions of ourselves
we will get to meet along the way.

But if I get to carry even a little of you
into every chapter that follows,
I think I will be alright.

And when I finally close this book,
I don't want the last line to be about heartbreak,
or about someone who couldn't love me right.

I want it to be about all of you.

Because after everything,
after every storm, every goodbye, every beginning,
I think the most beautiful thing life ever gave me
was the people I got to call mine.

With all the love I have,

to all the love that found me.`,
};
