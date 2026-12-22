(function(){
var CFG=window.PTG_CONFIG||{};
var WA=String(CFG.WHATSAPP||'201224530690').replace(/\D/g,''),WA_LOCAL=WA.indexOf('20')===0?'0'+WA.slice(2):WA;
var CATS=[
 {k:'skin',n:'العناية بالبشرة',t:'--c-skin'},
 {k:'hair',n:'العناية بالشعر',t:'--c-hair'},
 {k:'body',n:'الجسم واليدان والقدمان',t:'--c-body'},
 {k:'make',n:'مكياج الحواجب والشفاه',t:'--c-lip'},
 {k:'home',n:'العناية بالمنزل',t:'--c-home'}
];
var U_SH='بلّلي الشعر والفروة ووزّعي كمية مناسبة ودلّكي بأطراف الأصابع، ثم اشطفي جيدًا وأكملي بالبلسم عند الحاجة.';
var U_JELLY='مرّريه على شفاه نظيفة من المنتصف نحو الأطراف، وأضيفي طبقة أخرى للون أوضح وجدّدي عند الحاجة.';
var U_MATTE='طبّقيه على شفاه نظيفة وناعمة من المنتصف نحو الزوايا ثم املئي الشفتين، وأضيفي اللون حسب الرغبة.';
var U_WAND='أزيلي الزائد عن أداة التطبيق ووزّعي طبقة رقيقة من المنتصف إلى الأطراف، وأضيفي طبقة خفيفة عند الحاجة.';
var U_BROW='مشّطي الحاجب وأخرجي ٢–٣ مم فقط من السن، وارسمي خطوطًا خفيفة مع اتجاه الشعر ثم امزجي بالفرشاة.';
var U_WASH='ضعي كمية مناسبة على اليدين أو ليفة نظيفة مبللة ودلّكي الجسم بحركات لطيفة، ثم اشطفي جيدًا.';
function mk(id,c,t,ar,en,d,sz,price,o){o=o||{};o.id=id;o.c=c;o.t=t;o.ar=ar;o.en=en;o.d=d;o.sz=sz;o.price=price;o.brand=(id>=24&&id<=35)?'OCUZ':'PTG';return o;}
var P=[
 mk(1,'skin','pump','غسول الوجه المرطب','Timeless Moisturizing Facial Cleanser','تنظيف لطيف يزيل الأوساخ والدهون اليومية ويقلل الإحساس بالشد بعد الغسيل. برغوة غنية ناعمة وسهلة الشطف، ومناسب للبشرة الدهنية والحساسة والجافة.','',593,{i:['صوديوم PCA','حمض اللاكتيك','هيالورونات الصوديوم','مستخلص السنتيلا الآسيوية'],imgs:['img/s001-1.webp','img/s001-2.webp','img/s001-3.webp','img/s001-4.webp','img/s001-5.webp'],u:'بلّلي الوجه ووزّعي كمية صغيرة بين اليدين مع قليل من الماء، ودلّكي بلطف بعيدًا عن العينين ثم اشطفي جيدًا وجفّفي بالتربيت.'}),
 mk(2,'skin','jar','الكريم المرطب','Timeless Moisturizing Cream','ترطيب يعيد للبشرة الجافة والخشنة نعومتها وراحتها.','',684,{i:['بولي كواتيرنيوم ٥١','أيزومرات السكر','بانثينول','هيالورونات الصوديوم','مستخلص السنتيلا الآسيوية','مستخلص جذر قلنسوة','مستخلص الشاي','مستخلص جذر عرق السوس','مستخلص زهرة البابونج','مستخلص أوراق إكليل الجبل'],imgs:['img/s002-1.webp','img/s002-2.webp','img/s002-3.webp','img/s002-4.webp','img/s002-5.webp'],u:'بعد تنظيف الوجه وزّعي كمية مناسبة على الوجه والرقبة ودلّكي برفق. ضعيه بعد السيروم، ويأتي واقي الشمس كآخر خطوة نهارية.'}),
 mk(3,'skin','pump','تونر شد البشرة ومقاومة علامات تقدم السن','Firming Revitalizing Anti-Aging Toner','تونر خفيف برائحة الورد الدمشقي، بالببتيدات لتحسين مظهر الخطوط الدقيقة.','',1095,{i:['أسيتيل هيكساببتيد ٨','بالميتويل تترا ببتيد ٧','خميرة البيفيدا','بولي كواتيرنيوم ٥١','مستخلص الرجلة','مستخلص جذر قلنسوة','مستخلص هوتوينيا كوردتا','هيالورونات الصوديوم'],imgs:['img/b003-1.webp','img/b003-2.webp','img/b003-3.webp','img/b003-4.webp','img/b003-5.webp'],u:'بعد الغسول ضعي قليلًا على راحتي اليدين ووزّعي بالتربيت على الوجه والرقبة بعيدًا عن العينين، ثم استخدمي السيروم والكريم.'}),
 mk(4,'skin','dropper','سيروم شد البشرة ومقاومة علامات تقدم السن','Firming Revitalizing Anti-Aging Essence','عناية مركزة بالببتيدات ومشتقات تخمير البيفيدا لدعم حاجز البشرة.','',1346,{i:['أسيتيل هيكساببتيد ٨','بالميتويل تترا ببتيد ٧','خميرة البيفيدا','بولي كواتيرنيوم ٥١','هيالورونات الصوديوم'],imgs:['img/s004-1.webp','img/s004-2.webp','img/s004-3.webp','img/s004-4.webp','img/s004-5.webp'],u:'وزّعي كمية قليلة على بشرة نظيفة بعد التونر بالتربيت أو التدليك الخفيف بعيدًا عن العينين، ثم أكملي بالكريم المرطب.'}),
 mk(5,'skin','jar','كريم شد البشرة ومقاومة علامات تقدم السن','Firming Revitalizing Anti-Aging Cream','يرطب ويقلل مظهر الجفاف والخطوط الدقيقة ويمنح البشرة ملمسًا أنعم.','',1049,{i:['أسيتيل هيكساببتيد ٨','بالميتويل تترا ببتيد ٧','خميرة البيفيدا','بولي كواتيرنيوم ٥١','زيت بذور الجوجوبا','زيت الأفوكادو','مستخلص الرجلة','مستخلص جذر قلنسوة','مستخلص هوتوينيا كوردتا'],imgs:['img/s005-1.webp','img/s005-2.webp','img/s005-3.webp','img/s005-4.webp','img/s005-5.webp'],u:'صباحًا ومساءً وزّعي كمية مناسبة على الوجه والرقبة بعد التنظيف والسيروم، وأكملي روتين الصباح بواقي الشمس.'}),
 mk(6,'skin','pump','تونر التفتيح والإشراق','Whitening Radiant Revitalizing Toner','للمساعدة على تحسين مظهر البقع وتفاوت اللون مع ترطيب ومستخلصات نباتية.','',992,{i:['ألفا أربوتين','النياسيناميد','أيزومرات السكر','مستخلص جذر سكوتيلاريا بايكالينسيس','مستخلص عرق السوس','مستخلص الشاي','مستخلص السنتيلا الآسيوية'],imgs:['img/b004-1.webp','img/b004-2.webp','img/b004-3.webp','img/b004-4.webp','img/b004-5.webp'],u:'بعد تنظيف الوجه وزّعي قليلًا بالتربيت على الوجه والرقبة، ثم السيروم والمرطب. استخدمي واقي الشمس نهارًا.'}),
 mk(7,'skin','dropper','سيروم التفتيح والإشراق','Whitening Radiant Revitalizing Essence','يساعد على تقليل مظهر البقع والبهتان، مع ترطيب البشرة وتهدئتها.','',1197,{i:['النياسيناميد','مستخلص السنتيلا الآسيوية','مستخلص ماروبيوم فولغاري (الفراسيون)','هيالورونات الصوديوم'],imgs:['img/s007-1.webp','img/s007-2.webp','img/s007-3.webp','img/s007-4.webp','img/s007-5.webp','img/s007-6.webp','img/s007-7.webp','img/s007-8.webp','img/s007-9.webp'],u:'صباحًا ومساءً وزّعي كمية قليلة على الوجه بعد التنظيف والتونر، اتركيه يُمتص ثم ضعي الكريم، وأكملي روتين الصباح بواقي الشمس.'}),
 mk(8,'skin','pump','لوشن التفتيح والإشراق','Whitening Radiant Revitalizing Lotion','لوشن بقوام خفيف للعناية بمظهر التصبغات وترطيب البشرة.','',1049,{i:['ألفا أربوتين','النياسيناميد','حمض الترانيكساميك','أيزومرات السكر','هيالورونات الصوديوم','زيليتول','مستخلص جذر سكوتيلاريا بايكالينسيس','مستخلص عرق السوس','مستخلص الشاي','مستخلص السنتيلا الآسيوية'],imgs:['img/s008-1.webp','img/s008-2.webp','img/s008-3.webp','img/s008-4.webp','img/s008-5.webp'],u:'صباحًا ومساءً وزّعي كمية مناسبة على الوجه والرقبة بعد التنظيف والسيروم ودلّكي بلطف. استخدمي واقي الشمس نهارًا.'}),
 mk(9,'skin','jar','كريم التفتيح والإشراق','Whitening Radiant Revitalizing Cream','يجمع مكونات العناية بتفاوت اللون مع الترطيب والمستخلصات النباتية.','',935,{i:['النياسيناميد','ألفا أربوتين','حمض الترانيكساميك','هيالورونات الصوديوم','مستخلص الكلوريلا','مستخلص جذر سكوتيلاريا بايكالينسيس','مستخلص عرق السوس','مستخلص أوراق إكليل الجبل','مستخلص السنتيلا الآسيوية'],imgs:['img/s009-1.webp','img/s009-2.webp','img/s009-3.webp','img/s009-4.webp','img/s009-5.webp'],u:'وزّعيه على الوجه والرقبة بعد التنظيف والمستحضرات الأخف، ودلّكي برفق، وأكملي روتين النهار بواقي الشمس.'}),
 mk(10,'skin','pump','إيسنس نيكتار للترطيب والتغذية','Revitalizing Essence Nectar','قوام خفيف للبشرة الجافة والمجهدة يمنح إحساسًا بالترطيب والنعومة.','',228,{i:['توكوفيرول','ليسيثين','كولاجين متحلل','مستخلص الرجلة','مستخلص جذر قلنسوة','مستخلص هوتوينيا كوردتا'],imgs:['img/s010-1.webp','img/s010-2.webp','img/s010-3.webp','img/s010-4.webp','img/s010-5.webp'],u:'وزّعي كمية قليلة على بشرة نظيفة بالتربيت على الوجه والرقبة بعيدًا عن العينين، اتركيه يُمتص ثم أكملي بالمرطب عند الحاجة.'}),
 mk(11,'skin','jar','ماسك فروزن المركز للترطيب والتهدئة','Concentrated Extracts Moisturizing & Repairing Frozen Mask','ماسك جل منعش بالبابونج والرجلة لتهدئة البشرة وتقليل مظهر الجفاف والاحمرار.','٥٠ مل',228,{i:['بولي كواتيرنيوم ٥١','مستخلص الرجلة','مستخلص هوتوينيا كوردتا','مستخلص البابونج','هيالورونات الصوديوم','الجلسرين'],imgs:['img/s011-1.webp','img/s011-2.webp','img/s011-3.webp','img/s011-4.webp','img/s011-5.webp'],u:'يوزَّع على بشرة نظيفة بعيدًا عن العينين والشفاه، مع الالتزام بمدة الترك وطريقة الإزالة المحددتين على العبوة.'}),
 mk(12,'skin','jar','ماسك العناية الليلية بدون شطف','Overnight Repair Rinse-Free Facial Mask','عناية ليلية تُترك على البشرة أثناء النوم لتبدو أنعم وأكثر ترطيبًا في الصباح.','١٠٠ مل',1391,{i:['بولي كواتيرنيوم ٥١','هيالورونات الصوديوم','مستخلص السنتيلا الآسيوية','مستخلص جذر قلنسوة','مستخلص زهرة البابونج','مستخلص الشاي','مستخلص جذر عرق السوس','توكوفيرول (فيتامين هـ)'],imgs:['img/s012-1.webp','img/s012-2.webp','img/s012-3.webp','img/s012-4.webp','img/s012-5.webp'],u:'مساءً وزّعي طبقة خفيفة على الوجه بعد التنظيف، بعيدًا عن العينين والشفاه. اتركيه طوال الليل ونظّفي الوجه صباحًا.'}),
 mk(20,'skin','tube','واقي الشمس المرطب','Refreshing & Hydrating Sunscreen Lotion SPF50 PA+++','حماية نهارية SPF50 PA+++ مع مكونات مرطبة وتكوّن طبقة سريعة مقاومة للماء والعرق بملمس خفيف ومنعش، للعناية بنعومة البشرة.','٥٠ مل',1118,{i:['الجلسرين','بولي كواتيرنيوم ٥١','فيتامين هـ'],imgs:['img/s020-1.webp','img/s020-2.webp','img/s020-3.webp','img/s020-4.webp','img/s020-5.webp'],u:'وزّعي طبقة كافية ومتجانسة على الوجه والرقبة والأجزاء المكشوفة قبل التعرض للشمس، كآخر خطوة قبل المكياج. جدّدي التطبيق بعد السباحة أو التعرق.'}),
 mk(23,'skin','pack','مناديل تنظيف البشرة وإزالة المكياج','PTG Passion Cleansing Sheets','شرائح مزدوجة الوجهين بتغليف فردي، خالية من الكحول والعطور والأصباغ.','٣٠ قطعة',630,{i:['الألوفيرا','الهاماميليس','مستخلصات نباتية'],imgs:['img/s023-1.webp','img/s023-2.webp','img/s023-3.webp'],u:'استعملي قطعة نظيفة لكل مرة ومرّريها بلطف دون فرك عنيف. لا تستخدميها داخل العين، واتبعي تعليمات العبوة للتفعيل والشطف.'}),
 mk(13,'hair','pump','شامبو التحكم في الدهون والكثافة','Oil Control Volumizing & Plumping Shampoo','ينظّم إفراز الزيت ويحافظ على فروة الرأس منتعشة، ويمنح الشعر خفة ومظهرًا أكثر امتلاءً، وبمستخلص الفطر الأسود يقلل التجعد وتقصف الأطراف.','٤٠٠ مل',593,{i:['مستخلص الفطر الأسود'],imgs:['img/b012-1.webp','img/b012-2.webp','img/b012-3.webp','img/b012-4.webp'],u:U_SH}),
 mk(14,'hair','pump','شامبو الحرير والنعومة','Silky & Instantly Soft Fragrance Shampoo','برائحة عطرية تبقى في الشعر خفيفة وناعمة، ينظف الدهون والأوساخ ويترك فروة الرأس نظيفة ومنتعشة، ويقلل التجعد وتقصف الأطراف.','٤٠٠ مل',593,{i:['زيت بذور الجوجوبا','مستخلص الفطر الأسود','الكولاجين المتحلل'],imgs:['img/b014-1.webp','img/b014-2.webp','img/b014-3.webp','img/b014-4.webp','img/b014-5.webp'],u:U_SH}),
 mk(15,'hair','pump','شامبو القشرة والتحكم في الدهون','Plant Extract Anti-Dandruff & Oil-Control Shampoo','ينظف زيت فروة الرأس ويقلل من تكرار ظهور القشرة، وبزيت الجوجوبا ينظم إفراز الدهون، ومع مستخلص الفطر الأسود والورد يترك الشعر ناعمًا ولامعًا.','٢٥٠ مل',593,{i:['زيت بذور الجوجوبا','مستخلص الفطر الأسود','مستخلص زهرة الورد'],imgs:['img/s015-1.webp','img/s015-2.webp','img/s015-3.webp','img/s015-4.webp','img/s015-5.webp'],u:'بلّلي الشعر والفروة ووزّعي الشامبو مع التدليك اللطيف بأطراف الأصابع. التزمي بمدة الترك المحددة على العبوة ثم اشطفي جيدًا.'}),
 mk(16,'hair','pump','بلسم ترطيب ولمعان الشعر','Plant Extract Moisturizing & Shiny Hair Conditioner','يسهّل فك التشابك ويمنح الشعر نعومة ولمعانًا.','٤٠٠ مل',331,{i:['هيالورونات الصوديوم','بانثينول','الحرير المائي','مستخلص نخالة القمح','مستخلص فاكهة فيتكس','زيت بذور الخروع','زيت ثمار الزيتون','زيت خشب الأرز','زيت بذور جوزة الطيب'],imgs:['img/b016-1.webp','img/b016-2.webp','img/b016-3.webp','img/b016-4.webp','img/b016-5.webp'],u:'بعد الشامبو اعصري الماء الزائد ووزّعي البلسم على منتصف الشعر والأطراف، وفكّي التشابك بأصابعك. اتركيه المدة المحددة ثم اشطفي.'}),
 mk(17,'hair','jar','ماسك تغذية الشعر بخلاصة الحرير','Silk Essence Nourishing Hair Mask','للشعر الجاف والمجهد، بخلاصة الحرير والبانثينول. قوام كريمي حريري خفيف، سهل الامتصاص وغير لزج وسهل الشطف.','٢٥٠ جم',548,{i:['هيالورونات الصوديوم','بانثينول','الحرير المائي','مستخلص نخالة القمح','زيت خشب الأرز','زيت نواة جوزة الطيب','مستخلص ثمار الليمون','زيت ثمار البرغموت','مستخلص فاكهة فيتكس روتونديفوليا'],imgs:['img/b017-1.webp','img/b017-2.webp','img/b017-3.webp','img/b017-4.webp','img/b017-5.webp'],u:'بعد غسل الشعر أزيلي الماء الزائد ووزّعي الماسك على الأطوال والأطراف، مع التركيز على الأجزاء الجافة. اتركيه المدة المحددة ثم اشطفي جيدًا.'}),
 mk(18,'body','pump','غسول الجسم بالمستخلصات النباتية والعطر الفاخر','Plant Extract Luxury Fragrance Body Wash','ينظف ويرطب بلمسات عطرية من الورد وخشب الصندل والباتشولي.','٤٠٠ مل',570,{i:['الجلسرين','مزيج عطري من الورد وخشب الصندل والباتشولي','توكوفيرول (فيتامين هـ)'],imgs:['img/s018-1.webp','img/s018-2.webp','img/s018-3.webp','img/s018-4.webp','img/s018-5.webp'],u:U_WASH}),
 mk(19,'body','pump','غسول الجسم المنعش فائق الترطيب','Refreshing Ultra-Moisturizing Body Wash','انتعاش بروائح الليمون والياسمين والمسك، ويقلل الإحساس بالجفاف بعد الاستحمام.','٤٠٠ مل',707,{i:['الجلسرين','مزيج عطري من الليمون والياسمين والمسك'],imgs:['img/s019-1.webp','img/s019-2.webp','img/s019-3.webp','img/s019-4.webp','img/s019-5.webp'],u:U_WASH}),
 mk(21,'body','tube','كريم العناية بالقدمين','Gentle Renewal Foot Care Cream','باليوريا لتليين جلد الكعبين وتقليل الجفاف والخشونة.','',445,{i:['اليوريا','مكونات ملطفة وعازلة','فيتامين هـ'],imgs:['img/s021-1.webp','img/s021-2.webp','img/s021-3.webp','img/s021-4.webp'],u:'بعد غسل القدمين وتجفيفهما وزّعي الكريم على الكعبين والمناطق الجافة ودلّكي حتى يتوزع. تجنبي الجروح المفتوحة والمساحات الرطبة بين الأصابع.'}),
 mk(22,'body','tube','كريم اليدين بعطر زهر الكرز','Sweet Cherry Blossom Fragrance Hand Cream','ترطيب ونعومة لليدين مع لمسة عطرية من زهر الكرز، بقوام لوشن أبيض خفيف سريع الامتصاص وغير دهني.','٥٠ مل',171,{i:['الجلسرين','زيت الأفوكادو','أسيتات التوكوفيريل','توكوفيرول (فيتامين هـ)'],imgs:['img/s022-1.webp','img/s022-2.webp','img/s022-3.webp','img/s022-4.webp','img/s022-5.webp'],u:'وزّعي كمية صغيرة على يدين نظيفتين وجافتين ودلّكي ظهر اليدين والأصابع وحول الأظافر. جدّدي بعد الغسيل أو عند الجفاف.'}),
 mk(24,'make','pencil','قلم حواجب OCUZ المقاوم للماء','OCUZ Waterproof Eyebrow Pencil','رأس مائل وفرشاة مدمجة، ومقاوم للماء والعرق والتلطخ.','٠٫١٥ جم',157.5,{h:'#554234',sh:'١٠٢ — بني شوكولاتة',imgs:['img/b024-1.webp','img/b024-2.webp'],u:U_BROW}),
 mk(25,'make','pencil','قلم حواجب OCUZ المقاوم للماء','OCUZ Waterproof Eyebrow Pencil — Gray 103','درجة رمادية محايدة تناسب الشعر الداكن، بفرشاة مدمجة.','٠٫١٥ جم',157.5,{h:'#676769',sh:'١٠٣ — رمادي',imgs:['img/b029-1.webp','img/b029-2.webp'],u:U_BROW}),
 mk(26,'make','stick','أحمر شفاه OCUZ المرطب بقوام الجيلي','OCUZ Milky Jelly Moisturizing Lipstick','قوام جيلي ناعم ولمعان مرطب بدرجة بني وردي موف.','٣٫٦ جم',157.5,{h:'#944146',sh:'٣ — بني وردي موف',imgs:['img/b025J-1.webp','img/b025J-2.webp'],u:U_JELLY}),
 mk(27,'make','stick','أحمر شفاه OCUZ المرطب بقوام الجيلي','OCUZ Milky Jelly Moisturizing Lipstick','قوام جيلي ناعم ولمعان مرطب بدرجة أحمر كلاسيكي.','٣٫٦ جم',157.5,{h:'#881E1F',sh:'٤ — أحمر كلاسيكي',imgs:['img/b030J-1.webp','img/b030J-2.webp'],u:U_JELLY}),
 mk(28,'make','stick','أحمر شفاه OCUZ المرطب بقوام الجيلي','OCUZ Milky Jelly Moisturizing Lipstick','قوام جيلي ناعم ولمعان مرطب بدرجة أحمر برتقالي مرجاني.','٣٫٦ جم',157.5,{h:'#AF2523',sh:'٥ — أحمر برتقالي مرجاني',imgs:['img/b033J-1.webp','img/b033J-2.webp'],u:U_JELLY}),
 mk(29,'make','stick','بلسم الشفاه المغذي والمرطب','OCUZ Nourishing & Repairing Lip Balm','بشمع العسل وزيت جوز الهند وزبدة الشيا، للشفاه الجافة والخشنة بلمعة طبيعية.','٣٫٦ جم',157.5,{h:'#C79A6B',sh:'زبدة كاكاو',i:['شمع العسل','زيت جوز الهند','زبدة الشيا','زيوت نباتية'],imgs:['img/b026-1.webp','img/b026-2.webp','img/b026-3.webp','img/b026-4.webp'],u:'مرّري طبقة خفيفة على الشفتين وجدّديها عند الشعور بالجفاف. قبل الروج اتركيها تستقر وأزيلي الزيادة.'}),
 mk(30,'make','stick','أحمر شفاه OCUZ المخملي المطفي','OCUZ Velvet Matte Lipstick','تشطيب مخملي مطفي بدرجة أحمر برتقالي مرجاني، وتطبيق مباشر بالقلم.','٣٫٦ جم',315,{h:'#C5775B',sh:'٧ — أحمر برتقالي مرجاني',code:'034.B',imgs:['img/b034L-1.webp','img/b034L-2.webp','img/b034L-3.webp','img/b034L-4.webp'],u:U_MATTE}),
 mk(31,'make','stick','أحمر شفاه OCUZ المخملي المطفي','OCUZ Velvet Matte Lipstick','تشطيب مخملي مطفي بدرجة بني وردي موف تناسب اليومي والمناسبات.','٣٫٦ جم',315,{h:'#A35750',sh:'١٢ — بني وردي موف',code:'027.B',imgs:['img/b027-1.webp','img/b027-2.webp','img/b027-3.webp','img/b027-4.webp'],u:U_MATTE}),
 mk(32,'make','stick','أحمر شفاه OCUZ المخملي المطفي','OCUZ Velvet Matte Lipstick','تشطيب مخملي مطفي بدرجة بني أحمر كلاسيكي.','٣٫٦ جم',315,{h:'#A9755E',sh:'٩ — بني أحمر كلاسيكي',code:'031.B',imgs:['img/b031-1.webp','img/b031-2.webp','img/b031-3.webp','img/b031-4.webp'],u:U_MATTE}),
 mk(33,'make','wand','تينت شفاه OCUZ الحريري المطفي','OCUZ Velvet Soft Mist Lip Gloss','قوام سائل خفيف وتشطيب حريري مطفي بدرجة بني وردي موف، بأداة تطبيق.','٤ جم',315,{h:'#B55E65',sh:'١٠٣ — بني وردي موف',code:'028.B',imgs:['img/b033-1.webp','img/b033-2.webp'],u:U_WAND}),
 mk(34,'make','wand','تينت شفاه OCUZ الحريري المطفي','OCUZ Velvet Soft Mist Lip Gloss','قوام سائل خفيف وتشطيب حريري مطفي بدرجة أحمر برتقالي مرجاني.','٤ جم',315,{h:'#BD6F6F',sh:'١١٢ — أحمر برتقالي مرجاني',imgs:['img/b034-1.webp','img/b034-2.webp'],u:U_WAND}),
 mk(35,'make','wand','تينت شفاه OCUZ الحريري المطفي','OCUZ Velvet Soft Mist Lip Gloss','قوام سائل خفيف وتشطيب حريري مطفي غير لامع بدرجة أحمر عتيق بني، بأداة تطبيق.','٤ جم',315,{h:'#BA6963',sh:'١٠٨ — أحمر عتيق بني',code:'032.B',imgs:['img/b032-1.webp','img/b032-2.webp'],u:U_WAND}),
 mk(36,'home','jug','جيل غسيل الملابس PTG المركز بالإنزيمات','PTG Fragrance Care & Clean Laundry Detergent','تركيبة ٥ في ١ عالية التركيز بعطر زهري: تنظيف عميق وإزالة للروائح وتنعيم للأقمشة، خالية من الكلور ومتعادلة الحموضة، لكل أنواع الغسالات والغسيل اليدوي.','١ كجم',125,{code:'036.B',origin:'مصر',imgs:['img/b036-1.webp','img/b036-2.webp','img/b036-3.webp','img/b036-4.webp'],i:['إنزيمات لتفكيك البقع','مواد تنظيف أنيونية','مواد تنظيف غير أيونية','عطر زهري'],u:'ابدأ بنحو نصف كمية منظفك المعتادة وعدّلها حسب الحمولة ودرجة الاتساخ. للبقع المستعصية ضعه مباشرة على البقعة الجافة ثم اغسل القطعة واشطفها جيدًا.'})
];
var BYID={};P.forEach(function(p){BYID[p.id]=p;});
var GOV=['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء'];

function $(s){return document.querySelector(s);}
function fmt(n){try{return n.toLocaleString('ar-EG',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});}catch(e){return String(n);}}
function money(n){return fmt(n)+' جنيه';}
function toEn(s){return String(s).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);});}
function norm(s){return toEn(String(s)).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/[\u0649\u0626]/g,'\u064A').replace(/\u0624/g,'\u0648');}
function waUrl(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);}
function toneOf(p){if(p.h)return p.h;var c=CATS.filter(function(x){return x.k===p.c;})[0];return 'var('+c.t+')';}

/* product art */
function art(t){
 var T='class="s-t"',K='class="s-k"',L='class="s-l"';
 var m={
  pump:'<rect '+K+' x="43" y="8" width="14" height="8" rx="2"/><rect '+K+' x="47" y="16" width="6" height="10"/><rect '+T+' x="30" y="26" width="40" height="64" rx="7"/><rect '+L+' x="37" y="44" width="26" height="24" rx="3"/>',
  dropper:'<rect '+K+' x="44" y="8" width="12" height="20" rx="6"/><rect '+K+' x="41" y="28" width="18" height="10" rx="2"/><rect '+T+' x="32" y="38" width="36" height="52" rx="7"/><rect '+L+' x="38" y="54" width="24" height="20" rx="3"/>',
  jar:'<rect '+K+' x="22" y="30" width="56" height="15" rx="4"/><rect '+T+' x="24" y="45" width="52" height="42" rx="9"/><rect '+L+' x="33" y="57" width="34" height="18" rx="3"/>',
  tube:'<rect '+L+' x="28" y="12" width="44" height="8" rx="2"/><path '+T+' d="M29 20H71L66 82H34Z"/><rect '+K+' x="39" y="82" width="22" height="10" rx="2"/><rect '+L+' x="38" y="40" width="24" height="20" rx="3"/>',
  stick:'<rect '+K+' x="34" y="56" width="32" height="34" rx="4"/><path '+T+' d="M40 56V34L60 22V56Z"/><rect '+L+' x="34" y="52" width="32" height="6" rx="1"/>',
  pencil:'<g transform="rotate(-35 50 50)"><rect '+K+' x="43" y="6" width="14" height="10" rx="3"/><rect '+T+' x="43" y="16" width="14" height="50" rx="2"/><path '+L+' d="M43 66H57L50 90Z"/><path '+T+' d="M47.5 78H52.5L50 90Z"/></g>',
  pack:'<rect '+T+' x="22" y="24" width="56" height="58" rx="6"/><rect '+L+' x="22" y="24" width="56" height="9" rx="3"/><circle '+L+' cx="50" cy="58" r="13"/>',
  jug:'<rect '+K+' x="37" y="12" width="24" height="12" rx="3"/><rect '+T+' x="28" y="24" width="46" height="66" rx="9"/><path class="s-h" d="M74 40C90 42 90 66 74 70"/><rect '+L+' x="35" y="44" width="32" height="26" rx="3"/>',
  wand:'<rect '+K+' x="42" y="8" width="16" height="30" rx="5"/><rect '+K+' x="40" y="36" width="20" height="6" rx="2"/><rect '+T+' x="34" y="42" width="32" height="48" rx="8"/><rect '+L+' x="39" y="54" width="22" height="18" rx="3"/>'
 };
 return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">'+(m[t]||m.jar)+'</svg>';
}

/* state */
var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var routedHash='',lastSig=null;
var cart={},cat='all',query='',lastFocus=null,sortBy='def',ref=null;
try{var raw=localStorage.getItem('ptg-cart');if(raw){var o=JSON.parse(raw);if(o&&typeof o==='object')Object.keys(o).forEach(function(k){var n=Number(o[k]);if(/^\d{1,4}$/.test(k)&&Object.prototype.hasOwnProperty.call(BYID,k)&&isFinite(n)&&n>0)cart[k]=Math.min(99,n|0);});}}catch(e){}
function save(){try{localStorage.setItem('ptg-cart',JSON.stringify(cart));}catch(e){}}
function items(){return Object.keys(cart).map(function(k){return {p:BYID[k],q:cart[k]};});}
function count(){return items().reduce(function(a,x){return a+x.q;},0);}
function total(){return items().reduce(function(a,x){return a+x.p.price*x.q;},0);}

/* static bits */
$('#hwa').href=waUrl('مرحبًا، عندي استفسار عن منتجات MAGY STORE');
$('#hero-wa').href=waUrl('مرحبًا، عندي استفسار عن منتجات MAGY STORE');
$('#foot-wa').href=waUrl('مرحبًا، عندي استفسار عن منتجات MAGY STORE');
$('#govs').innerHTML=GOV.map(function(g){return '<option value="'+g+'">';}).join('');

/* theme */
function applyTheme(t){if(t)document.documentElement.setAttribute('data-theme',t);}
try{applyTheme(localStorage.getItem('ptg-theme'));}catch(e){}
$('#theme').addEventListener('click',function(){
 var cur=document.documentElement.getAttribute('data-theme');
 if(!cur)cur=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
 var nx=cur==='dark'?'light':'dark';applyTheme(nx);try{localStorage.setItem('ptg-theme',nx);}catch(e){}
});
function setHH(){var h=document.querySelector('.top');if(h)document.documentElement.style.setProperty('--hh',h.offsetHeight+'px');}
setHH();window.addEventListener('resize',setHH);
/* toast */
var toastT=null;
function toast(m){var t=$('#toast');t.innerHTML='<span></span>';t.firstChild.textContent=m;clearTimeout(toastT);toastT=setTimeout(function(){t.innerHTML='';},2200);}
/* routines */
var ROUT=[
 {n:'روتين التفتيح',d:'خطوات متكاملة لبشرة أكثر إشراقًا.',ids:[6,7,8,9],img:'img/s007-2.webp'},
 {n:'روتين الشد',d:'عناية متكاملة لبشرة أكثر تماسكًا.',ids:[3,4,5],img:'img/s004-3.webp'},
 {n:'روتين الترطيب',d:'غسول وإيسنس وماسك للترطيب اليومي.',ids:[1,10,11],img:'img/b003-5.webp'},
 {n:'روتين الشعر',d:'شامبو وبلسم وماسك للشعر.',ids:[14,16,17],img:'img/b014-3.webp'}
];
function renderRoutines(){
 var box=$('#routines');box.hidden=!!query.trim()||cat!=='all';
 var sig=ROUT.map(function(r){return r.ids.map(function(i){return i+':'+BYID[i].price;}).join(',');}).join('|');
 if(box.getAttribute('data-sig')===sig&&box.querySelector('#rflow'))return;
 box.setAttribute('data-sig',sig);
 box.firstChild.innerHTML='<div class="pnl"><h2>روتينك إيه؟</h2><p class="sub">أربع روتينات جاهزة. اسحب لتغيير الروتين، وأضف كل منتجاته للسلة بضغطة واحدة.</p><div class="rflow" id="rflow" tabindex="0" role="group" aria-roledescription="carousel" aria-label="الروتينات الجاهزة">'+ROUT.map(function(r,k){
  var sum=r.ids.reduce(function(a,i){return a+BYID[i].price;},0);
  var th=r.ids.map(function(i,j){var p=BYID[i];return '<button class="rp3" type="button" data-act="detail" data-id="'+i+'" style="--j:'+j+'" aria-label="'+p.ar+'">'+(p.imgs?'<img src="'+p.imgs[0]+'" alt="" loading="lazy" width="120" height="120">':art(p.t))+'</button>';}).join('');
  return '<div class="fw"><article class="rcard"><div class="rimg"><img src="'+r.img+'" alt="" loading="lazy" width="600" height="480"><span class="rtag">روتين '+fmt(k+1)+' من '+fmt(ROUT.length)+'</span></div><div class="rbody"><h3>'+r.n+'</h3><p class="desc">'+r.d+'</p><div class="rprods">'+th+'</div><div class="rfoot"><span class="price">'+money(sum)+'</span><small>'+fmt(r.ids.length)+' منتجات</small></div><button class="btn primary" type="button" data-bundle="'+k+'">أضف الروتين للسلة</button></div></article></div>';
 }).join('')+'</div><div class="fnav"><button class="cirb" type="button" id="rf-p" aria-label="الروتين السابق"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="cdots" id="rf-d"></div><button class="cirb" type="button" id="rf-n" aria-label="الروتين التالي"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>';
 flow3d($('#rflow'),$('#rf-d'),$('#rf-p'),$('#rf-n'),'.rcard',34,true);
}

function flow3d(tr,dd,pb,nb,sel,deg,auto){
 var kids=tr.children,n=kids.length;if(!n)return;
 function pitch(){return kids[0].offsetWidth+(parseFloat(getComputedStyle(tr).columnGap)||0);}
 function cur(){return Math.max(0,Math.min(n-1,Math.round(tr.scrollLeft/Math.max(1,pitch()))));}
 dd.innerHTML=Array.apply(null,Array(n)).map(function(){return '<i></i>';}).join('');
 function mark(){var i=cur();[].forEach.call(dd.children,function(e,k){e.className=k===i?'on':'';});}
 function go(i){tr.scrollTo({left:(((i%n)+n)%n)*pitch(),behavior:RM?'auto':'smooth'});}
 var hold=0;function pause(){hold=Date.now()+9000;}
 tr.addEventListener('scroll',mark,{passive:true});mark();
 if(pb)pb.addEventListener('click',function(){pause();go(cur()-1);});
 if(nb)nb.addEventListener('click',function(){pause();go(cur()+1);});
 tr.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();pause();go(cur()-1);}else if(e.key==='ArrowRight'){e.preventDefault();pause();go(cur()+1);}});
 ['pointerdown','touchstart','wheel','focusin'].forEach(function(ev){tr.addEventListener(ev,pause,{passive:true});});
 cover(tr,sel,deg,2);
 var vis=false;
 if(window.IntersectionObserver)new IntersectionObserver(function(en){vis=en[0].isIntersecting;},{threshold:.35}).observe(tr);
 if(auto&&!RM)setInterval(function(){if(vis&&!document.hidden&&Date.now()>hold)go(cur()+1);},4200);
 return {go:go,cur:cur};
}
/* order ref */
function getRef(){if(!ref){var d=new Date(),p=function(n){return ('0'+n).slice(-2);},c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r='';for(var i=0;i<4;i++)r+=c.charAt(Math.floor(Math.random()*c.length));ref='YMN-'+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+r;}return ref;}

/* cards */
function actHtml(id){
 var q=cart[id]||0;
 if(!q)return '<button class="btn primary" type="button" data-act="add">أضف للسلة</button>';
 return '<div class="step"><button type="button" data-act="inc" aria-label="زيادة الكمية">+</button><output aria-live="polite">'+fmt(q)+'</output><button type="button" data-act="dec" aria-label="إنقاص الكمية">−</button></div>';
}
function cardHtml(p){
 var shade=p.sh?'<span class="shade"><i class="sw"></i>'+p.sh+'</span>':'';
 return '<article class="card" data-id="'+p.id+'" data-cat="'+p.c+'" style="--tone:'+toneOf(p)+'">'+
 '<button class="tile'+(p.imgs?' has':'')+'" type="button" data-act="detail" aria-label="تفاصيل '+p.ar+'"'+(p.imgs?' style="--b:url('+p.imgs[0]+')"':'')+'>'+(p.old?'<span class="badge">'+Math.round((1-p.price/p.old)*100)+'%-</span>':(p.isNew?'<span class="badge">جديد</span>':''))+(p.imgs?'<img src="'+p.imgs[0]+'" alt="" loading="lazy" decoding="async" width="500" height="400">':art(p.t))+'</button>'+
 '<div class="cbody"><div class="meta"><span dir="ltr">'+p.brand+'</span>'+shade+'</div>'+
 '<h3>'+p.ar+'</h3><p class="en" dir="ltr">'+p.en+'</p><p class="desc">'+p.d+'</p>'+
 (p.rate?'<div class="rate"><span class="stars" style="--r:'+p.rate[0]+'" role="img" aria-label="تقييم '+fmt(p.rate[0])+' من ٥">★★★★★</span>'+fmt(p.rate[1])+' مراجعات</div>':'')+
 '<div class="line"><span class="price">'+money(p.price)+'</span>'+(p.old?'<s class="old">'+money(p.old)+'</s>':'')+(p.sz?'<span class="size">'+p.sz+'</span>':'')+'</div>'+
 '<div class="act" data-id="'+p.id+'">'+actHtml(p.id)+'</div>'+
 '<div class="links"><button class="lk" type="button" data-act="detail">التفاصيل</button><a class="lk w" target="_blank" rel="noopener noreferrer" href="'+waUrl('مرحبًا، أريد طلب: '+p.ar+(p.sh?' ('+p.sh+')':'')+' بسعر '+money(p.price))+'">اطلب عبر واتساب</a></div>'+
 '</div></article>';
}
function renderChips(){
 var vis=visible();
 var cnts={all:vis.length};CATS.forEach(function(c){cnts[c.k]=0;});vis.forEach(function(p){cnts[p.c]++;});
 var html='<button class="chip" type="button" data-cat="all" aria-pressed="'+(cat==='all')+'">الكل<small>'+fmt(cnts.all)+'</small></button>';
 CATS.forEach(function(c){html+='<button class="chip" type="button" data-cat="'+c.k+'" aria-pressed="'+(cat===c.k)+'">'+c.n+'<small>'+fmt(cnts[c.k])+'</small></button>';});
 html+='<button class="chip hot" type="button" data-go="routines">روتين جاهز</button>';
 $('#chips').innerHTML=html;
 $('#rcount').textContent=query.trim()?('نتائج البحث عن «'+query.trim()+'»: '+fmt(cnts.all)+' منتج'):('عرض '+fmt(cnts[cat]||0)+' منتج');
 document.querySelectorAll('.cc').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-cat')===cat));});
}
/* search: tokenized AND match, synonyms, scoring, near-match fallback */
var SYNRAW=[['سيروم','serum','essence','ايسنس','اسنس'],['شامبو','شمبو','shampoo'],['بلسم','conditioner','كونديشنر'],['ماسك','mask','قناع'],['كريم','cream'],['لوشن','lotion'],['تونر','toner'],['غسول','cleanser','wash','فوم'],['روج','احمر شفاه','lipstick','ليب ستيك'],['تينت','tint','gloss','جلوس'],['حواجب','حاجب','brow','eyebrow'],['واقي','sunscreen','spf','شمس'],['غسيل','laundry','detergent','مسحوق'],['تفتيح','whitening','تبييض'],['مرطب','ترطيب','moisturizing','moisturizer','hydrating'],['شعر','hair'],['بشره','skin'],['وجه','face'],['يد','ايد','hand']];
var SYN=SYNRAW.map(function(g){return g.map(norm);});
var SC={},nearMode=false;
function qesc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function tokens(q){return norm(q).split(/[^a-z0-9\u0621-\u064A]+/).filter(Boolean).map(function(t){return t.length>4?t.replace(/^(\u0648\u0627\u0644|\u0628\u0627\u0644|\u0643\u0627\u0644|\u0641\u0627\u0644|\u0644\u0644|\u0627\u0644)/,''):t;});}
function altsOf(t){
 var a=[t];
 if(t.length>=3)SYN.forEach(function(g){
  var hit=g.some(function(m){return m.length>=3&&(m.indexOf(t)>-1||t.indexOf(m)>-1);});
  if(hit)g.forEach(function(m){if(a.indexOf(m)<0)a.push(m);});
 });
 return a;
}
function hayOf(p){
 var c=CATS.filter(function(x){return x.k===p.c;})[0];
 var nameH=norm([p.ar,p.en,p.sh||'',p.brand].join(' '));
 var restH=norm([p.d,p.sz||'',p.price,c?c.n:'',Array.isArray(p.i)?p.i.join(' '):'',typeof p.u==='string'?p.u:''].join(' '));
 return [nameH,restH];
}
function hasAny(h,alts){return alts.some(function(a){return h.indexOf(a)>-1;});}
function visible(){
 SC={};nearMode=false;
 var base=P.filter(function(p){return !p.hidden;});
 var ts=tokens(query);
 if(!ts.length)return base;
 var alts=ts.map(altsOf);
 var rows=base.map(function(p){
  var h=hayOf(p),s=0,hit=0;
  alts.forEach(function(al){
   if(hasAny(h[0],al)){s+=3;hit++;}else if(hasAny(h[1],al)){s+=1;hit++;}
  });
  return {p:p,s:s,hit:hit};
 });
 var full=rows.filter(function(r){return r.hit===ts.length;});
 if(!full.length&&ts.length>1){full=rows.filter(function(r){return r.hit>0;});nearMode=full.length>0;}
 full.forEach(function(r){SC[r.p.id]=r.s;});
 return full.map(function(r){return r.p;});
}
/* 3D scroll: depth reveal + scroll-linked parallax + progress bar */
var TOUCH=!RM&&!!window.matchMedia&&matchMedia('(hover:none)').matches,frame3d=null;
var RV_SEL='#main .card,#main .sec>h2,.pnl,.rts .rc,.foot .in',rvIO=null,rvOn=false;
function rvDone(el){el.classList.add('in');setTimeout(function(){el.classList.remove('rv','rl','rr','in');},1200);}
function reveal3d(){
 if(!rvOn||document.body.classList.contains('searching'))return;
 var n=0;
 document.querySelectorAll(RV_SEL).forEach(function(el){
  if(el._rv)return;el._rv=1;
  var r=el.getBoundingClientRect();
  el.classList.add('rv');
  if(el.classList.contains('card')){var k=n++%3;el.classList.add(k===0?'rl':k===2?'rr':'rv');el.style.setProperty('--d',(k*70)+'ms');}
  rvIO.observe(el);
 });
}
function init3d(){
 var sp=$('#sp'),hero=document.querySelector('.hero'),ban=document.querySelector('.ban'),tk=false;
 if(!RM&&'IntersectionObserver' in window){
  rvOn=true;document.documentElement.classList.add('js3d');
  rvIO=new IntersectionObserver(function(es){es.forEach(function(e){
   if(e.isIntersecting||e.boundingClientRect.top<0){rvIO.unobserve(e.target);rvDone(e.target);}
  });},{threshold:.08,rootMargin:'0px 0px -5% 0px'});
  setTimeout(function(){document.querySelectorAll('.rv:not(.in)').forEach(rvDone);},4000);
  reveal3d();
 }
 function frame(){
  tk=false;
  var y=window.pageYOffset||0,h=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  if(sp)sp.style.setProperty('--sp',Math.min(1,y/h).toFixed(4));
  if(RM)return;
  if(TOUCH){var vh=innerHeight||1;document.querySelectorAll('#main .card').forEach(function(c){var r=c.getBoundingClientRect();if(r.bottom<-120||r.top>vh+120)return;var v=((r.top+r.height/2)/vh-.5)*2;c.style.setProperty('--st',Math.max(-1,Math.min(1,v)).toFixed(3));});}
  if(hero&&hero.offsetParent){var r=hero.getBoundingClientRect();var p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height)));hero.style.setProperty('--hp',p.toFixed(3));}
  if(ban&&ban.offsetParent){var b=ban.getBoundingClientRect();var q=Math.min(1,Math.max(0,-b.top/Math.max(1,b.height)));ban.style.setProperty('--hp',q.toFixed(3));}
 }
 window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(frame);}},{passive:true});
 window.addEventListener('resize',frame);frame3d=frame;frame();
}
init3d();
function renderMain(){
 var vis=visible(),html='',shown=0;
 CATS.forEach(function(c){
  if(cat!=='all'&&cat!==c.k)return;
  var list=vis.filter(function(p){return p.c===c.k;});
  if(sortBy==='def'&&query.trim())list=list.slice().sort(function(a,b){return (SC[b.id]||0)-(SC[a.id]||0);});else if(sortBy==='asc')list=list.slice().sort(function(a,b){return a.price-b.price;});else if(sortBy==='desc')list=list.slice().sort(function(a,b){return b.price-a.price;});
  if(!list.length)return;
  shown+=list.length;
  html+='<section class="sec" style="--tone:var('+c.t+')" aria-labelledby="h-'+c.k+'"><h2 id="h-'+c.k+'"><i></i>'+c.n+'<small>'+fmt(list.length)+' منتج</small></h2><div class="grid">'+list.map(cardHtml).join('')+'</div></section>';
 });
 if(!shown){html='<div class="none"><p>لا توجد منتجات مطابقة لـ «'+qesc(query.trim())+'». جرّب كلمة أخرى أو اضغط على اقتراح:</p><div class="sugg">'+['سيروم','شامبو','روج','كريم','ماسك','غسول','واقي الشمس','غسيل'].map(function(w){return '<button class="chip" type="button" data-q="'+w+'">'+w+'</button>';}).join('')+'</div><p><a class="lk w" target="_blank" rel="noopener noreferrer" href="'+waUrl('مرحبًا، أبحث عن: '+query.trim())+'">اسأل عن المنتج على واتساب</a></p></div>';}
 else if(nearMode)html='<p class="near">لم نجد منتجًا يطابق كل الكلمات، وهذه نتائج قريبة من «'+qesc(query.trim())+'»:</p>'+html;
 $('#main').innerHTML=html;
 renderChips();renderRoutines();reveal3d();if(frame3d)frame3d();
}

/* cart ui */
function syncActs(){
 document.querySelectorAll('.act').forEach(function(a){a.innerHTML=actHtml(a.getAttribute('data-id'));});
}
function renderCart(){
 var it=items(),n=count();
 $('#cnt').textContent=fmt(n);
 var bar=$('#bar');bar.hidden=n===0;
 $('#bar-btn').textContent='عرض السلة · '+fmt(n)+' '+(n>10?'منتجًا':n===1?'منتج':n===2?'منتجان':'منتجات')+' · '+money(total());
 $('#empty').hidden=it.length>0;
 $('#tot').hidden=it.length===0;
 $('#clear').hidden=it.length===0;
 $('#total').textContent=money(total());
 $('#items').innerHTML=it.map(function(x){
  var p=x.p;
  return '<li class="it" data-id="'+p.id+'"><div class="itm">'+(p.imgs?'<img class="ith" src="'+p.imgs[0]+'" alt="" width="56" height="56" loading="lazy" decoding="async">':'')+'<div><h3>'+p.ar+(p.sh?' <span class="u">('+p.sh+')</span>':'')+'</h3><p class="u">'+money(p.price)+' للواحد</p></div></div><strong class="price">'+money(p.price*x.q)+'</strong>'+
  '<div class="st"><div class="step"><button type="button" data-act="inc" aria-label="زيادة الكمية">+</button><output>'+fmt(x.q)+'</output><button type="button" data-act="dec" aria-label="إنقاص الكمية">−</button></div><button class="rm" type="button" data-act="rm">حذف</button></div></li>';
 }).join('');
 $('#otext').value=orderText();$('#send').href=waUrl($('#otext').value);
}
function sync(){save();syncActs();renderCart();var d=$('#det');if(!d.hidden){var id=d.getAttribute('data-id');var a=d.querySelector('.act');if(a)a.innerHTML=actHtml(id);}}
function setQty(id,q){var old=cart[id]||0;q=Math.max(0,Math.min(99,q));if(q)cart[id]=q;else delete cart[id];sync();if(q>old&&BYID[id])toast('تمت إضافة «'+BYID[id].ar+'» إلى السلة');}

/* form + order */
function getForm(){return {name:$('#f-name').value.trim(),phone:$('#f-phone').value.trim(),gov:$('#f-gov').value.trim(),addr:$('#f-addr').value.trim(),note:$('#f-note').value.trim()};}
function orderText(){
 var f=getForm(),L=['طلب جديد من MAGY STORE','رقم الطلب: '+getRef(),'','الاسم: '+f.name,'الموبايل: '+f.phone,'المحافظة: '+f.gov,'العنوان: '+f.addr,'','الطلبات:'];
 items().forEach(function(x){L.push('• '+x.p.ar+(x.p.sh?' ('+x.p.sh+')':'')+' × '+fmt(x.q)+' = '+money(x.p.price*x.q));});
 L.push('','الإجمالي: '+money(total()),'الدفع: عند الاستلام');
 if(f.note)L.push('ملاحظات: '+f.note);
 return L.join('\n');
}
function saveCustomer(){try{if($('#f-rem').checked)localStorage.setItem('ptg-cust',JSON.stringify(getForm()));else localStorage.removeItem('ptg-cust');}catch(e){}}
try{if(localStorage.getItem('ptg-rem')==='0')$('#f-rem').checked=false;}catch(e){}
$('#f-rem').addEventListener('change',function(){try{localStorage.setItem('ptg-rem',this.checked?'1':'0');}catch(e){}saveCustomer();});
$('#f').addEventListener('submit',function(e){e.preventDefault();});
try{var cu=$('#f-rem').checked?JSON.parse(localStorage.getItem('ptg-cust')||'null'):null;if(cu&&typeof cu==='object'){$('#f-name').value=cu.name||'';$('#f-phone').value=cu.phone||'';$('#f-gov').value=cu.gov||'';$('#f-addr').value=cu.addr||'';$('#f-note').value=cu.note||'';}}catch(e){}
function validate(){
 var f=getForm(),ok=true,first=null;
 function bad(id,eid,msg){ok=false;$('#'+id).setAttribute('aria-invalid','true');$('#'+eid).textContent=msg;if(!first)first=$('#'+id);}
 function good(id,eid){$('#'+id).removeAttribute('aria-invalid');$('#'+eid).textContent='';}
 if(f.name.length<2)bad('f-name','e-name','اكتب اسمك.');else good('f-name','e-name');
 if(!/^01[0125]\d{8}$/.test(toEn(f.phone).replace(/[\s-]/g,'')))bad('f-phone','e-phone','اكتب رقم موبايل مصري من ١١ رقمًا يبدأ بـ ٠١.');else good('f-phone','e-phone');
 if(f.gov.length<2)bad('f-gov','e-gov','اكتب المحافظة.');else good('f-gov','e-gov');
 if(f.addr.length<6)bad('f-addr','e-addr','اكتب العنوان بالتفصيل.');else good('f-addr','e-addr');
 if(first)first.focus();
 return ok;
}
function showStatus(t){var s=$('#status');s.textContent=t;s.hidden=!t;}

$('#f').addEventListener('input',function(){saveCustomer();$('#otext').value=orderText();$('#send').href=waUrl($('#otext').value);});
$('#send').addEventListener('click',function(e){
 if(!items().length){e.preventDefault();showStatus('السلة فارغة. أضف منتجًا أولًا.');return;}
 if(!validate()){e.preventDefault();showStatus('أكمل بيانات التوصيل أولًا.');return;}
 var sg=JSON.stringify([getForm(),cart]);if(lastSig&&lastSig!==sg)ref=null;lastSig=sg;var t=orderText();$('#otext').value=t;this.href=waUrl(t);postOrder();
 showStatus('افتح واتساب واضغط إرسال لإتمام الطلب. لن يصلنا الطلب إلا بعد إرسالك للرسالة.');
});
$('#copy-order').addEventListener('click',function(){
 if(!items().length){showStatus('السلة فارغة. أضف منتجًا أولًا.');return;}
 if(!validate()){showStatus('أكمل بيانات التوصيل أولًا.');return;}
 var t=orderText(),ta=$('#otext');ta.value=t;
 function fallback(){$('#odet').open=true;ta.focus();ta.select();showStatus('انسخ النص يدويًا من الخانة بالأسفل وأرسله على واتساب '+WA_LOCAL+'.');}
 try{navigator.clipboard.writeText(t).then(function(){showStatus('تم نسخ نص الطلب. الصقه في محادثة واتساب '+WA_LOCAL+'.');},fallback);}catch(e){fallback();}
});
$('#copy-num').addEventListener('click',function(){
 var b=this;
 function done(m){b.textContent=m;setTimeout(function(){b.textContent='نسخ الرقم';},1800);}
 try{navigator.clipboard.writeText(WA_LOCAL).then(function(){done('تم النسخ');},function(){done('انسخه من الشاشة');});}catch(e){done('انسخه من الشاشة');}
});

/* panels */
function openPanel(el){lastFocus=document.activeElement;$('#ov').hidden=false;el.hidden=false;document.body.classList.add('lock');var x=el.querySelector('.x');if(x)x.focus();}
function closeAll(){$('#ov').hidden=true;$('#cart').hidden=true;$('#det').hidden=true;document.body.classList.remove('lock');if(/^#p-\d+$/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}routedHash='';}if(lastFocus&&lastFocus.focus){try{lastFocus.focus();}catch(e){}}}
function gal(p){
 var im=p.imgs.map(function(s,i){return '<div class="sl" style="--b:url('+s+')"><img src="'+s+'" alt="'+p.ar+' صورة '+fmt(i+1)+'" loading="'+(i?'lazy':'eager')+'" width="800" height="800"></div>';}).join('');
 var th=p.imgs.map(function(s,i){return '<button type="button" class="th" data-g="'+i+'" aria-label="الصورة '+fmt(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+s+'" alt="" width="56" height="56"></button>';}).join('');
 return '<div class="galw"><div class="gal" tabindex="0" aria-label="صور المنتج">'+im+'</div><button type="button" class="gn gp" data-g="prev" aria-label="الصورة السابقة"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="display:block;margin:auto"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="gn gx" data-g="next" aria-label="الصورة التالية"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="display:block;margin:auto"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="thumbs">'+th+'</div>';
}
function initGal(d){
 var g=d.querySelector('.gal');if(!g)return;
 var ths=d.querySelectorAll('.th');cover(g,'.sl img',34,1);
 function pitch(){return g.children[0]?g.children[0].offsetWidth:g.clientWidth;}
 function idx(){return Math.round(g.scrollLeft/pitch());}
 function go(i){i=Math.max(0,Math.min(ths.length-1,i));g.scrollTo({left:i*pitch(),behavior:'smooth'});}
 g.addEventListener('scroll',function(){var i=idx();ths.forEach(function(t,k){t.setAttribute('aria-pressed',String(k===i));});});
 d.querySelectorAll('[data-g]').forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-g');go(v==='prev'?idx()-1:v==='next'?idx()+1:+v);});});
 g.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1);}else if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1);}});
}
function openDetail(id){
 var p=BYID[id],d=$('#det');if(!p||p.hidden)return;
 d.setAttribute('data-id',id);d.style.setProperty('--tone',toneOf(p));
 $('#dt').textContent=p.ar;
 var dl='<dt>العلامة</dt><dd dir="ltr" style="text-align:right">'+p.brand+'</dd>';
 if(p.sh)dl+='<dt>الدرجة</dt><dd>'+p.sh+'</dd>';
 if(p.sz)dl+='<dt>'+(p.c==='make'||p.c==='home'?'الوزن الصافي':'الحجم')+'</dt><dd>'+p.sz+'</dd>';
 if(p.code)dl+='<dt>كود المنتج</dt><dd dir="ltr" style="text-align:right">'+p.code+'</dd>';
 if(p.origin)dl+='<dt>بلد الصنع</dt><dd>'+p.origin+'</dd>';
 var ing=(p.i&&p.i.length)?'<div><h4>المكونات</h4><ul class="ing">'+p.i.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div>':'';
 $('#dcontent').innerHTML=(p.imgs?gal(p):'<div class="dtile">'+art(p.t)+'</div>')+'<div class="dbody"><p class="en" dir="ltr" style="font-size:.85rem">'+p.en+'</p><p>'+p.d+'</p><p class="price" style="font-size:1.4rem">'+money(p.price)+'</p><dl class="dl">'+dl+'</dl>'+ing+''+(p.u?'<div><h4>طريقة الاستخدام</h4><p class="desc">'+p.u+'</p></div>':'')+(p.c==='home'?'':'<p class="patch">يُفضّل تجربة المنتج على مساحة صغيرة من الجلد قبل أول استخدام، وإيقافه عند ظهور تهيّج.</p>')+'<div class="dact"><button class="btn" type="button" data-share="'+id+'">نسخ رابط المنتج</button><div class="act" data-id="'+id+'">'+actHtml(id)+'</div><a class="btn wa" target="_blank" rel="noopener noreferrer" href="'+waUrl('مرحبًا، أريد طلب: '+p.ar+(p.sh?' ('+p.sh+')':'')+' بسعر '+money(p.price))+'">اطلب عبر واتساب</a></div></div>';
 openPanel(d);initGal(d);
}

document.addEventListener('click',function(e){
 var bd=e.target.closest('[data-bundle]');
 if(bd){var r=ROUT[+bd.getAttribute('data-bundle')];r.ids.forEach(function(i){i=String(i);cart[i]=(cart[i]||0)+1;});sync();toast('تمت إضافة «'+r.n+'» إلى السلة');return;}
 var sh=e.target.closest('[data-share]');
 if(sh){var u=location.href.split('#')[0]+'#p-'+sh.getAttribute('data-share');
  var done=function(m){sh.textContent=m;setTimeout(function(){sh.textContent='نسخ رابط المنتج';},1800);};
  try{navigator.clipboard.writeText(u).then(function(){done('تم نسخ الرابط');},function(){done('الرابط: '+u);});}catch(x){done('الرابط: '+u);}
  return;}
 var c=e.target.closest('[data-cat]');
 var go=e.target.closest('[data-go]');
 var sq=e.target.closest('[data-q]');
 if(sq){var qq=sq.getAttribute('data-q');$('#q').value=qq;setQuery(qq);return;}
 if(go){cat='all';$('#q').value='';setQuery('');var rt=$('#routines');if(rt&&rt.scrollIntoView)rt.scrollIntoView({behavior:'smooth',block:'start'});return;}
 if(c&&(c.classList.contains('chip')||c.classList.contains('cc'))){cat=c.getAttribute('data-cat');if(query){query='';$('#q').value='';document.body.classList.remove('searching');$('#q').parentNode.classList.remove('has');$('#qx').hidden=true;}renderMain();var m=$('#main');if(m&&m.scrollIntoView)m.scrollIntoView({behavior:'smooth',block:'start'});return;}
 var b=e.target.closest('[data-act]');if(!b)return;
 var act=b.getAttribute('data-act'),h=b.closest('[data-id]'),id=h?h.getAttribute('data-id'):null;
 if(act==='add')setQty(id,1);
 else if(act==='inc')setQty(id,(cart[id]||0)+1);
 else if(act==='dec')setQty(id,(cart[id]||0)-1);
 else if(act==='rm')setQty(id,0);
 else if(act==='clear'){cart={};ref=null;sync();}
 else if(act==='detail')openDetail(id);
 else if(act==='cart'){$('#otext').value=orderText();showStatus('');openPanel($('#cart'));}
 else if(act==='close')closeAll();
});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'&&!$('#ov').hidden){closeAll();return;}
 if(e.key==='Tab'&&!$('#ov').hidden){
  var pn=!$('#det').hidden?$('#det'):$('#cart');
  var fs=[].filter.call(pn.querySelectorAll('a[href],button,input,textarea,select,summary,[tabindex="0"]'),function(x){return !x.disabled&&x.offsetParent!==null;});
  if(!fs.length)return;var a=fs[0],z=fs[fs.length-1];
  if(!pn.contains(document.activeElement)){e.preventDefault();a.focus();}
  else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
  else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
 }
});
$('#sort').addEventListener('change',function(){sortBy=this.value;renderMain();});
function route(){
 if(location.hash===routedHash)return;
 var m=/^#p-(\d+)$/.exec(location.hash);
 if(m&&BYID[m[1]]&&!BYID[m[1]].hidden){routedHash=location.hash;openDetail(m[1]);}
 else{var c=/^#cat-([a-z]+)$/.exec(location.hash);if(c&&CATS.some(function(x){return x.k===c[1];})){routedHash=location.hash;cat=c[1];renderMain();}}
}
window.addEventListener('hashchange',route);
function setQuery(v){
 var was=query.trim()!=='';
 query=v;var has=query.trim()!=='';
 if(has&&cat!=='all')cat='all';
 document.body.classList.toggle('searching',has);
 var qb=$('#q').parentNode;qb.classList.toggle('has',query!=='');$('#qx').hidden=query==='';
 renderMain();
 if(has&&!was)window.scrollTo(0,0);
 else if(!has&&was)window.scrollTo(0,0);
}
$('#q').addEventListener('input',function(){setQuery(this.value);});
$('#q').addEventListener('keydown',function(e){
 if(e.key==='Escape'&&this.value){e.preventDefault();this.value='';setQuery('');}
 else if(e.key==='Enter'){e.preventDefault();this.blur();var sh=$('#shop');if(sh&&sh.scrollIntoView)sh.scrollIntoView({block:'start'});}
});
$('#qx').addEventListener('click',function(){var q=$('#q');q.value='';setQuery('');q.focus();});

(function(){
 var tr=$('#ctr'),pick={skin:1,hair:14,body:18,make:31,home:36};
 var cards=[{k:'all',n:'كل المنتجات',img:'img/hero-main.webp',t:'--accent',c:P.length}].concat(CATS.map(function(c){var p=BYID[pick[c.k]]||P.filter(function(x){return x.c===c.k;})[0];return {k:c.k,n:c.n,img:p&&p.imgs?p.imgs[0]:'',t:c.t,c:P.filter(function(x){return x.c===c.k;}).length};}));
 tr.innerHTML=cards.map(function(c){return '<div class="fw"><button class="cc" type="button" data-cat="'+c.k+'" aria-pressed="false" style="--tone:var('+c.t+')">'+(c.img?'<img src="'+c.img+'" alt="" loading="lazy" width="460" height="613">':'')+'<span class="ar" aria-hidden="true">←</span><span class="ci"><b>'+c.n+'</b><small>'+fmt(c.c)+' منتج</small></span></button></div>';}).join('');
 flow3d(tr,$('#cdots'),$('#c-prev'),$('#c-next'),'.cc',38,true);
 tr.querySelectorAll('.cc').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-cat')===cat));});
})();
(function(){
 var t=$('#bant'),n=t.children.length,d=$('#bdots');
 d.innerHTML=Array.apply(null,Array(n)).map(function(_,i){return '<button type="button" data-i="'+i+'" aria-label="الصورة '+fmt(i+1)+'"></button>';}).join('');
 var dots=d.querySelectorAll('button');
 function idx(){return Math.round(t.scrollLeft/t.clientWidth);}
 function go(i){i=(i+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:'smooth'});}
 function mark(){var i=idx();dots.forEach(function(b,k){if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});}
 t.addEventListener('scroll',mark);mark();cover(t,'img',24);
 $('#b-prev').addEventListener('click',function(){go(idx()-1);});
 $('#b-next').addEventListener('click',function(){go(idx()+1);});
 dots.forEach(function(b){b.addEventListener('click',function(){go(+b.getAttribute('data-i'));});});
 t.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1);}else if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1);}});
})();
/* ===== 3D ===== */
function cover(box,sel,deg,unit){
 if(RM||!box)return;
 var kids=box.querySelectorAll(sel),raf=0;
 function upd(){raf=0;var w=(unit===2&&kids[0]?kids[0].parentNode.offsetWidth+(parseFloat(getComputedStyle(box).columnGap)||0):unit&&kids[0]?kids[0].offsetWidth:box.clientWidth)||1,p=box.scrollLeft/w;
  for(var i=0;i<kids.length;i++){var r=i-p,a=Math.abs(r);
   kids[i].style.transform=(a<.004||a>1.6)?'':'perspective(900px) rotateY('+(r*-deg).toFixed(2)+'deg) scale('+(1-Math.min(1,a)*(unit?.16:.08)).toFixed(3)+')';if(unit===2)kids[i].style.opacity=(1-Math.min(1,a)*.4).toFixed(2);}
 }
 function q(){if(!raf)raf=requestAnimationFrame(upd);}
 box.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);upd();
}
var ring={n:0,step:45,R:200,ang:0,tgt:0,drag:false,cap:false,moved:0,lastX:0,vel:0,idle:0,inView:true,run:false,front:-1,t0:0,ready:false};
function ringCaption(f){
 var s=$('#r3s');if(!s||!s.children.length)return;
 [].forEach.call(s.children,function(b,i){b.tabIndex=i===f?0:-1;if(i===f)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 var p=BYID[s.children[f].getAttribute('data-id')];if(!p)return;
 $('#r3name').textContent=p.ar;$('#r3price').textContent=money(p.price);$('#r3go').setAttribute('data-id',p.id);
}
function ringPaint(){
 var s=$('#r3s');if(!s||!ring.n)return;
 s.style.transform='translateZ('+(-ring.R)+'px) rotateY('+ring.ang.toFixed(2)+'deg)';
 var it=s.children;
 for(var i=0;i<it.length;i++){var rel=((i*ring.step+ring.ang)%360+540)%360-180;it[i].style.opacity=(.4+.6*Math.max(0,Math.cos(rel*Math.PI/180))).toFixed(2);}
 var f=(((Math.round(-ring.ang/ring.step))%ring.n)+ring.n)%ring.n;
 if(f!==ring.front){ring.front=f;ringCaption(f);}
}
function ringLoop(t){
 if(!ring.inView||document.hidden){ring.run=false;return;}
 var dt=Math.min(.05,Math.max(0,(t-ring.t0)/1000));ring.t0=t;
 var now=performance.now(),moving=false;
 if(ring.drag){ring.ang=ring.tgt;moving=true;}
 else if(!RM&&now>ring.idle){ring.tgt-=10*dt;ring.ang=ring.tgt;moving=true;}
 else{var d=ring.tgt-ring.ang;if(Math.abs(d)>.05){ring.ang+=d*Math.min(1,dt*9);moving=true;}else ring.ang=ring.tgt;}
 ringPaint();
 if(moving||ring.idle>now)requestAnimationFrame(ringLoop);else ring.run=false;
}
function ringKick(){if(!ring.run){ring.run=true;ring.t0=performance.now();requestAnimationFrame(ringLoop);}}
function ringRot(d){ring.tgt=(Math.round(ring.tgt/ring.step)+d)*ring.step;ring.idle=performance.now()+5000;ringKick();}
function ringSize(){
 var s=$('#r3s');if(!s||!s.children.length)return;
 var w=s.children[0].offsetWidth||140;ring.R=Math.round((w/2)/Math.tan(Math.PI/ring.n)*1.12);
 s.style.setProperty('--R',ring.R+'px');ringPaint();
}
function ringInit(){
 var el=$('#r3');if(!el||ring.ready)return;ring.ready=true;
 window.addEventListener('resize',ringSize);
 el.addEventListener('pointerdown',function(e){if(e.button>0)return;ring.drag=true;ring.cap=false;ring.moved=0;ring.lastX=e.clientX;ring.vel=0;ring.idle=performance.now()+4500;ringKick();});
 el.addEventListener('pointermove',function(e){
  if(!ring.drag)return;var dx=e.clientX-ring.lastX;ring.lastX=e.clientX;ring.moved+=Math.abs(dx);
  if(!ring.cap&&ring.moved>6){ring.cap=true;el.classList.add('grab');try{el.setPointerCapture(e.pointerId);}catch(x){}}
  ring.tgt+=dx*.32;ring.vel=dx*.32;
 });
 function end(){if(!ring.drag)return;ring.drag=false;el.classList.remove('grab');ring.tgt=Math.round((ring.tgt+ring.vel*6)/ring.step)*ring.step;ring.idle=performance.now()+4500;ringKick();}
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('click',function(e){if(ring.moved>6){e.stopPropagation();e.preventDefault();ring.moved=0;}},true);
 el.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();ringRot(1);}else if(e.key==='ArrowRight'){e.preventDefault();ringRot(-1);}});
 $('#r3p').addEventListener('click',function(){ringRot(1);});
 $('#r3n').addEventListener('click',function(){ringRot(-1);});
 if(window.IntersectionObserver){new IntersectionObserver(function(en){ring.inView=en[0].isIntersecting;if(ring.inView)ringKick();},{threshold:.05}).observe(el);}
 document.addEventListener('visibilitychange',function(){if(!document.hidden)ringKick();});
}
function renderRing(){
 var s=$('#r3s'),w=$('#r3w');if(!s||!w)return;
 var ids=[7,20,14,17,18,22,31,36].filter(function(i){var p=BYID[i];return p&&!p.hidden&&p.imgs;});
 P.forEach(function(p){if(ids.length<6&&!p.hidden&&p.imgs&&ids.indexOf(p.id)<0)ids.push(p.id);});
 if(ids.length<3){w.hidden=true;return;}
 w.hidden=false;
 var sig=ids.join(',');if(s.getAttribute('data-sig')===sig)return;
 s.setAttribute('data-sig',sig);
 ring.n=ids.length;ring.step=360/ring.n;ring.ang=ring.tgt=0;ring.front=-1;
 s.style.setProperty('--n',ring.n);
 s.innerHTML=ids.map(function(id,k){var p=BYID[id];return '<button class="r3i" type="button" data-act="detail" data-id="'+id+'" style="--i:'+k+'" tabindex="-1" aria-label="'+p.ar+' - '+money(p.price)+'"><img src="'+p.imgs[0]+'" alt="" width="300" height="300" decoding="async" draggable="false"><span class="rn">'+p.ar+'</span><span class="rp">'+money(p.price)+'</span></button>';}).join('');
 ringInit();ringSize();ringKick();
}
/* ميل ثلاثي الأبعاد للكروت مع ماوس فقط */
(function(){
 if(RM||!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 var cur=null,raf=0,ev=null;
 function reset(el){if(!el)return;el.style.transition='transform .45s cubic-bezier(.2,.7,.2,1)';el.style.transform='';el.style.removeProperty('--gx');el.style.removeProperty('--gy');el.classList.remove('t3on');}
 document.addEventListener('pointermove',function(e){
  if(e.pointerType==='touch')return;
  var el=e.target&&e.target.closest?e.target.closest('.card,.cc'):null;
  if(el!==cur){reset(cur);cur=el;if(el){el.style.transition='transform .12s ease-out';el.classList.add('t3on');}}
  if(!cur)return;ev=e;
  if(!raf)raf=requestAnimationFrame(function(){raf=0;if(!cur)return;var b=cur.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width-.5,y=(ev.clientY-b.top)/b.height-.5;
   cur.style.transform='perspective(900px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*9).toFixed(2)+'deg) scale(1.015)';
   cur.style.setProperty('--gx',((x+.5)*100).toFixed(1)+'%');cur.style.setProperty('--gy',((y+.5)*100).toFixed(1)+'%');});
 },{passive:true});
 document.addEventListener('pointerout',function(e){if(!e.relatedTarget&&cur){reset(cur);cur=null;}});
})();
renderRing();
renderMain();renderCart();route();

/* ===== Supabase (اختياري): الأسعار والتقييمات والطلبات ===== */
var SB=String(CFG.SUPABASE_URL||'').replace(/\/+$/,''),KEY=String(CFG.SUPABASE_ANON_KEY||'');
function sbOn(){return /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SB)&&KEY.length>20&&KEY.indexOf('YOUR')<0;}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function safeImg(u){u=String(u||'').trim();return /^(https:\/\/|img\/)/.test(u)?u.replace(/["'()\\<>\s]/g,function(c){return encodeURIComponent(c);}):'';}
function applyRows(rows){
 rows.forEach(function(r){
  var p=BYID[r.id];
  if(!p){
   if(r.active===false)return;
   var c=CATS.some(function(x){return x.k===r.cat;})?r.cat:'skin';
   p=mk(Number(r.id),c,'jar',esc(r.name_ar||'منتج'),esc(r.name_en||''),esc(r.description||''),esc(r.size||''),Number(r.price)||0,{});
   var im=safeImg(r.image_url);if(im)p.imgs=[im];
   P.push(p);BYID[p.id]=p;
  }
  if(r.brand)p.brand=esc(r.brand);
  if(r.price!=null&&isFinite(Number(r.price)))p.price=Number(r.price);
  p.old=(r.old_price!=null&&Number(r.old_price)>p.price)?Number(r.old_price):null;
  p.rate=(r.rating!=null&&Number(r.reviews)>0)?[Math.max(0,Math.min(5,Number(r.rating))),Number(r.reviews)|0]:null;
  p.hidden=r.active===false;p.isNew=!!r.is_new;
  if(p.hidden&&cart[p.id]){delete cart[p.id];}
 });
 save();
}
function refreshCats(){
 var vis=P.filter(function(p){return !p.hidden;});
 document.querySelectorAll('.cc').forEach(function(b){
  var k=b.getAttribute('data-cat'),n=k==='all'?vis.length:vis.filter(function(p){return p.c===k;}).length,sm=b.querySelector('small');
  if(sm)sm.textContent=fmt(n)+' منتج';
 });
}
function loadRemote(){
 if(!sbOn()||!window.fetch)return;
 fetch(SB+'/rest/v1/products?select=*',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}})
 .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
 .then(function(rows){if(!Array.isArray(rows))return;applyRows(rows);renderRing();renderMain();renderCart();refreshCats();ldProducts();route();})
 .catch(function(){/* نكمل بالبيانات المدمجة */});
}
function postOrder(){
 if(!sbOn()||!window.fetch)return;
 var f=getForm(),body={ref:getRef(),name:f.name,phone:toEn(f.phone).replace(/[\s-]/g,''),governorate:f.gov,address:f.addr,note:f.note||null,
  items:items().map(function(x){return {id:x.p.id,name:x.p.ar,shade:x.p.sh||null,qty:x.q,price:x.p.price};}),total:total()};
 try{fetch(SB+'/rest/v1/orders',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(body),keepalive:true}).catch(function(){});}catch(e){}
}
function ldProducts(){
 try{var el=document.getElementById('ld-p');if(!el){el=document.createElement('script');el.type='application/ld+json';el.id='ld-p';document.head.appendChild(el);}
  var base=location.href.split('#')[0].replace(/[^\/]*$/,'');
  el.textContent=JSON.stringify({'@context':'https://schema.org','@type':'ItemList',itemListElement:P.filter(function(p){return !p.hidden;}).map(function(p,i){
   var it={'@type':'Product',name:p.ar,brand:{'@type':'Brand',name:p.brand},offers:{'@type':'Offer',price:String(p.price),priceCurrency:'EGP',url:base+'#p-'+p.id}};
   if(p.imgs&&p.imgs[0])it.image=new URL(p.imgs[0],base).href;
   return {'@type':'ListItem',position:i+1,item:it};})});
 }catch(e){}
}
ldProducts();
loadRemote();
})();
