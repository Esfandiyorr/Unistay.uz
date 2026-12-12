// City explorer shares the tour's georeferenced atlas, photographs and Leaflet.
(() => {
// OSM road centrelines, extracted from OpenFreeMap. All traffic is illustrative.
function animateCity(){
 const roads=[[[37.27685,67.104492],[37.276896,67.104578],[37.27664,67.105629],[37.276059,67.106209],[37.275325,67.10638],[37.274881,67.10711],[37.274727,67.107818],[37.274693,67.109149],[37.27477,67.110307],[37.273942,67.110586],[37.273541,67.110972],[37.272926,67.111723],[37.272619,67.111927],[37.272012,67.112153],[37.271782,67.112324],[37.271432,67.113022],[37.270271,67.114491],[37.267871,67.116691],[37.267274,67.116884],[37.266932,67.117131],[37.265686,67.118579],[37.265071,67.119073],[37.264559,67.119673],[37.263901,67.12021],[37.263542,67.120628],[37.262321,67.122313],[37.26157,67.123632],[37.261211,67.123976],[37.260938,67.125006],[37.260981,67.126261],[37.260844,67.127999],[37.260511,67.12919],[37.260272,67.129608],[37.26011,67.130531],[37.259256,67.131937],[37.25888,67.132698],[37.258838,67.133031],[37.258863,67.134147],[37.258718,67.134694],[37.258564,67.135735],[37.258214,67.13685],[37.257369,67.138535],[37.255815,67.141335],[37.255533,67.141936],[37.255063,67.142408],[37.25368,67.144071],[37.25327,67.145959],[37.253048,67.146388],[37.25251,67.146893],[37.252399,67.147536],[37.25245,67.148126],[37.252518,67.14833],[37.252356,67.148781],[37.253236,67.151678],[37.253424,67.152128],[37.253552,67.154059],[37.253825,67.15627],[37.253654,67.157482],[37.253475,67.157825],[37.253458,67.158158],[37.253347,67.158587],[37.253236,67.158673],[37.253184,67.158995],[37.253253,67.1604],[37.253116,67.161312],[37.253099,67.162288],[37.253406,67.16363],[37.253372,67.164048],[37.25368,67.166011],[37.254611,67.167985],[37.255345,67.169874],[37.255345,67.171118],[37.255464,67.172234],[37.25555,67.174444],[37.255473,67.174788],[37.254952,67.176021],[37.254798,67.176869],[37.254482,67.177995],[37.254286,67.17821],[37.254013,67.178264],[37.253833,67.178425],[37.25368,67.178886],[37.252962,67.180431],[37.25251,67.181107],[37.251972,67.18174],[37.251835,67.182094],[37.251605,67.182448],[37.251434,67.182877],[37.251271,67.183639],[37.251135,67.183886],[37.250708,67.184122],[37.250306,67.184583],[37.248658,67.18675],[37.248598,67.186975],[37.248436,67.187254],[37.247958,67.187705],[37.247147,67.188681],[37.246327,67.190473],[37.245217,67.192383]],[[37.280379,67.202157],[37.280285,67.202779],[37.279884,67.204056],[37.279269,67.207028],[37.279286,67.207714],[37.279542,67.209474],[37.279687,67.210214],[37.281642,67.216008],[37.282778,67.220095],[37.282871,67.220696],[37.282974,67.223336],[37.283401,67.225567],[37.285603,67.229826],[37.285791,67.23032],[37.285799,67.230728],[37.285646,67.231157],[37.285441,67.231489],[37.285006,67.231972],[37.284673,67.232187],[37.278458,67.234408],[37.278279,67.234569],[37.278108,67.235051],[37.278023,67.235899],[37.278074,67.236789],[37.278347,67.237852],[37.278697,67.238678],[37.278774,67.239236],[37.278731,67.240673],[37.278765,67.242583],[37.279047,67.243913],[37.279132,67.244622],[37.278953,67.245458],[37.278671,67.245973],[37.278347,67.246284],[37.276605,67.247508],[37.274778,67.248977],[37.274036,67.249278],[37.273831,67.24946]],[[37.232467,67.265633],[37.237589,67.263815],[37.240638,67.263086],[37.24525,67.260854],[37.245959,67.260586],[37.247796,67.2602],[37.249538,67.26005],[37.251442,67.260017],[37.252954,67.259889],[37.253406,67.259663],[37.255891,67.258086],[37.256071,67.261251],[37.256182,67.261552],[37.256993,67.262796],[37.257061,67.263129],[37.257053,67.263311],[37.25695,67.263472],[37.255072,67.265328],[37.254944,67.265553],[37.254892,67.265832],[37.254568,67.26904],[37.255131,67.280273]],[[37.216403,67.296238],[37.209704,67.30009],[37.207884,67.300916],[37.206175,67.301549],[37.205782,67.301753],[37.204936,67.3026],[37.204757,67.302675],[37.204406,67.302622],[37.203287,67.30215],[37.202945,67.302128],[37.202518,67.30231],[37.202176,67.302611],[37.201911,67.302654],[37.20051,67.302182],[37.200347,67.302064],[37.200287,67.301806],[37.200578,67.300798],[37.20127,67.299607],[37.207141,67.290251],[37.208149,67.288803],[37.20832,67.288953],[37.209217,67.289017],[37.209567,67.2892],[37.211481,67.290723],[37.211746,67.291088],[37.211883,67.291517],[37.212199,67.29214],[37.212353,67.293288],[37.212541,67.293996],[37.213643,67.296485],[37.214053,67.297568],[37.21472,67.299639],[37.214754,67.299886]],[[37.26531,67.217329],[37.271355,67.208412],[37.271748,67.20795],[37.272661,67.207178],[37.285347,67.198906],[37.286149,67.198423],[37.287216,67.197951],[37.289265,67.197543],[37.300275,67.195705]],[[37.300275,67.195564],[37.287532,67.197747],[37.286636,67.198069],[37.285526,67.198659],[37.272516,67.207124],[37.27197,67.207553],[37.271124,67.208498],[37.266591,67.21516],[37.26531,67.217144]],[[37.198561,67.206223],[37.198655,67.206405],[37.199424,67.207242],[37.200048,67.207564],[37.20051,67.208294],[37.20098,67.208294],[37.201287,67.20838],[37.201279,67.208562],[37.20145,67.208734],[37.203013,67.209957],[37.203706,67.210321],[37.204278,67.210847],[37.204628,67.212692],[37.204936,67.214978],[37.20503,67.215031],[37.206184,67.214817],[37.206748,67.215053],[37.207038,67.215493],[37.207312,67.215729],[37.207389,67.216791],[37.208055,67.216694],[37.208542,67.216705],[37.210379,67.216887],[37.210499,67.216952],[37.210789,67.219291],[37.211712,67.219752],[37.211986,67.219613],[37.212157,67.219613],[37.212182,67.220138],[37.212601,67.220364],[37.212883,67.220428],[37.213216,67.220943],[37.214694,67.220149],[37.217582,67.217821],[37.218291,67.217134],[37.219376,67.216426],[37.220504,67.215482],[37.220632,67.215482],[37.221102,67.217145],[37.22141,67.216737],[37.222161,67.216201],[37.223887,67.214785],[37.225604,67.213744]],[[37.219579,67.280273],[37.217343,67.27757],[37.213353,67.2733],[37.212157,67.271883],[37.211661,67.271905],[37.211481,67.271776],[37.211422,67.271647],[37.211447,67.270274],[37.211567,67.268804],[37.212045,67.26521],[37.212182,67.264448],[37.212379,67.263966],[37.214882,67.259631],[37.21501,67.259449],[37.215224,67.259299],[37.21953,67.258333],[37.221059,67.257904],[37.222264,67.257775],[37.230328,67.258161]],[[37.230328,67.204506],[37.228594,67.205011],[37.227296,67.205096],[37.227005,67.204807],[37.226723,67.204753],[37.226339,67.204903],[37.225707,67.205011],[37.225126,67.204914],[37.224075,67.204539],[37.22346,67.204775],[37.222785,67.204839],[37.222136,67.205011],[37.221734,67.204732],[37.221162,67.204463],[37.22053,67.204539],[37.220419,67.204474],[37.219581,67.20338],[37.219163,67.203015],[37.21865,67.203047],[37.218009,67.202672],[37.21765,67.202607],[37.21566,67.202865],[37.207457,67.204303],[37.202176,67.205397],[37.198561,67.206223],[37.198082,67.206298],[37.196066,67.206309],[37.195331,67.207065]],[[37.292142,67.280273],[37.291698,67.279404],[37.291271,67.27802],[37.291066,67.277044],[37.290998,67.274255],[37.290801,67.272956],[37.290238,67.270896],[37.290025,67.270564],[37.289717,67.268193],[37.28941,67.26639],[37.28941,67.265843],[37.289845,67.264352],[37.290708,67.261906],[37.290759,67.261305],[37.290486,67.255608],[37.293371,67.255501],[37.29355,67.255372],[37.293635,67.255071],[37.293482,67.251327],[37.293601,67.251241],[37.294745,67.25123],[37.294822,67.250533],[37.296255,67.250576],[37.296341,67.250361],[37.297442,67.244139],[37.297723,67.243549]],[[37.274224,67.250501],[37.274539,67.249836],[37.274813,67.249439],[37.28638,67.240684],[37.290443,67.23754],[37.290665,67.23753],[37.291143,67.237744],[37.292867,67.239161],[37.295206,67.241403],[37.297237,67.243463],[37.297442,67.24357],[37.297723,67.243549],[37.297988,67.243398],[37.29891,67.242669],[37.299294,67.242229],[37.300275,67.240505]],[[37.269212,67.283943],[37.268367,67.293041],[37.268922,67.299639],[37.269331,67.301667],[37.270501,67.305025],[37.27372,67.309531],[37.274719,67.311044],[37.274975,67.311516],[37.27681,67.316097]],[[37.280037,67.324219],[37.283939,67.329143],[37.284169,67.329497],[37.284639,67.330474],[37.285099,67.331793],[37.285492,67.332598],[37.286166,67.333596],[37.286901,67.334347],[37.293942,67.340741],[37.296768,67.343445],[37.298381,67.345376],[37.300275,67.34796]],[[37.249726,67.292655],[37.250033,67.294768],[37.250187,67.29553],[37.250426,67.296227],[37.250614,67.29671],[37.252732,67.300776],[37.253398,67.302364],[37.253705,67.30334],[37.253962,67.304467],[37.254209,67.306205],[37.25426,67.306924],[37.254269,67.311623],[37.254346,67.312267],[37.254457,67.312728],[37.255345,67.314831],[37.255388,67.315099],[37.255362,67.315743],[37.252859,67.324219]],[[37.233848,67.259427],[37.234224,67.258687],[37.25133,67.236328]],[[37.251183,67.236328],[37.242962,67.247164],[37.233651,67.259223]],[[37.223622,67.266905],[37.217095,67.269233],[37.216702,67.269534],[37.215583,67.270596],[37.212421,67.271733],[37.212157,67.271883],[37.212438,67.271851],[37.215694,67.270671],[37.216625,67.269716],[37.217078,67.269341],[37.223639,67.267002]],[[37.274224,67.250501],[37.274591,67.252872],[37.274574,67.254363],[37.274275,67.259889],[37.274531,67.262185],[37.273916,67.266347],[37.273788,67.268203],[37.274907,67.273954],[37.274958,67.278171],[37.275137,67.279533],[37.275093,67.280273]],[[37.254414,67.287526],[37.254713,67.288535],[37.255072,67.290541],[37.255319,67.291399],[37.255285,67.292805],[37.255593,67.293663],[37.256515,67.295358],[37.256822,67.29568],[37.25789,67.297869],[37.258095,67.298555],[37.258334,67.298931],[37.258564,67.299038],[37.258598,67.299542],[37.258487,67.300444],[37.258957,67.303061],[37.258863,67.304306],[37.259017,67.304703],[37.259213,67.305733],[37.259478,67.306323],[37.258428,67.307782],[37.258419,67.307879],[37.259094,67.308673],[37.259879,67.30937],[37.261066,67.310765]],[[37.245214,67.192383],[37.244567,67.193413],[37.243824,67.193949],[37.243525,67.194314],[37.243269,67.194936],[37.243295,67.195644],[37.243252,67.195816],[37.243149,67.195998],[37.242842,67.196192],[37.242739,67.196374],[37.242731,67.197211],[37.242099,67.199196],[37.2418,67.199614],[37.241117,67.200011],[37.240784,67.200419],[37.240561,67.200848],[37.240519,67.201309],[37.240391,67.201642],[37.239844,67.202564],[37.239707,67.202961],[37.239332,67.203476],[37.239092,67.203584],[37.238699,67.203552],[37.236991,67.204614],[37.236171,67.204528],[37.235847,67.204313],[37.235531,67.203798],[37.235351,67.203702],[37.234992,67.203712],[37.234488,67.203863],[37.234241,67.203723],[37.233899,67.203401],[37.233703,67.203315],[37.233498,67.203326],[37.232447,67.203755],[37.231473,67.20427],[37.230328,67.204506]],[[37.26531,67.217144],[37.26145,67.222788],[37.253902,67.23282],[37.251182,67.236328]],[[37.251332,67.236328],[37.253347,67.233764],[37.261527,67.222874],[37.26531,67.217332]],[[37.24771,67.324219],[37.248778,67.326193],[37.249153,67.326686],[37.250033,67.327502],[37.250691,67.32792],[37.250973,67.328027],[37.253398,67.328478],[37.258522,67.33174],[37.2597,67.332394],[37.260161,67.332555],[37.26531,67.333719]],[[37.26531,67.333613],[37.259726,67.332319],[37.25888,67.331868],[37.253774,67.328575],[37.253253,67.328306],[37.251681,67.328027],[37.250785,67.327824],[37.250477,67.327684],[37.249751,67.327158],[37.249196,67.326601],[37.248863,67.326128],[37.247813,67.324219]],[[37.255891,67.258086],[37.256814,67.257657],[37.257873,67.257485],[37.261297,67.257153],[37.261912,67.25696],[37.265173,67.255125],[37.267573,67.253891],[37.272636,67.250544],[37.273831,67.24946]],[[37.24782,67.324219],[37.240971,67.311516],[37.237068,67.304521]],[[37.235487,67.280273],[37.234847,67.281979],[37.234693,67.28317],[37.23477,67.283868],[37.235573,67.287741],[37.236453,67.291657],[37.236632,67.292225],[37.237025,67.293009],[37.241347,67.300562],[37.241851,67.301538]],[[37.230328,67.307456],[37.231123,67.308104],[37.232498,67.309842],[37.237948,67.317331],[37.238913,67.319734],[37.241065,67.322309],[37.243284,67.324219]],[[37.295538,67.332855],[37.294941,67.329165],[37.294958,67.328843],[37.295086,67.328489],[37.295112,67.328156],[37.294514,67.324498],[37.294309,67.3238],[37.293874,67.322749],[37.29314,67.320313],[37.292705,67.319444],[37.292654,67.319101],[37.292747,67.318747],[37.292739,67.3185],[37.292526,67.316977],[37.292312,67.314627],[37.291792,67.312664],[37.291356,67.310754]],[[37.254277,67.308383],[37.253594,67.308383],[37.253167,67.308469],[37.252484,67.308758],[37.238904,67.315764],[37.238144,67.316183],[37.237469,67.316655]],[[37.216241,67.218926],[37.215403,67.212338],[37.21519,67.21103],[37.214857,67.209506],[37.214455,67.208487],[37.214053,67.206942],[37.213062,67.197962]],[[37.257914,67.324219],[37.257821,67.323403],[37.258001,67.321762],[37.258112,67.321182],[37.258376,67.320389],[37.258402,67.320131],[37.258171,67.319648],[37.258163,67.319337],[37.258607,67.313769],[37.258658,67.313608],[37.258863,67.313501],[37.259785,67.313297],[37.260161,67.313297],[37.260895,67.313458],[37.261126,67.313383],[37.260793,67.311645],[37.261109,67.311258],[37.261391,67.311366],[37.262082,67.312117],[37.263594,67.313393]],[[37.241954,67.301452],[37.241031,67.299714],[37.237196,67.293051],[37.236778,67.292215],[37.23653,67.291474],[37.234873,67.283825]],[[37.21765,67.202607],[37.217779,67.206202],[37.218334,67.207918],[37.219026,67.207822],[37.219402,67.208015],[37.220137,67.208884],[37.221504,67.209238],[37.222272,67.208776],[37.223272,67.208015],[37.224237,67.207704],[37.224964,67.207253],[37.226322,67.206759],[37.227185,67.206631],[37.228048,67.206674]],[[37.264917,67.186579],[37.26525,67.186557],[37.265558,67.185785],[37.267948,67.183338],[37.268179,67.1838],[37.268341,67.184379],[37.26905,67.184057],[37.269536,67.185591],[37.269434,67.185817],[37.269938,67.187834],[37.270219,67.189744],[37.270194,67.190108],[37.270108,67.190323],[37.268939,67.191042],[37.268495,67.191525],[37.26913,67.192383]],[[37.273532,67.206459],[37.273421,67.206212],[37.273216,67.206041],[37.273131,67.205708],[37.273447,67.204957],[37.273626,67.2047],[37.274702,67.203723],[37.274778,67.203552],[37.274753,67.203208],[37.273071,67.198766],[37.272294,67.197039],[37.271159,67.195119],[37.269132,67.192383]],[[37.230328,67.208628],[37.231388,67.208562],[37.232789,67.208626],[37.233967,67.208487],[37.236812,67.2078],[37.237939,67.207993],[37.238298,67.208143],[37.239357,67.20838],[37.241527,67.208605],[37.24227,67.208551],[37.242893,67.208422],[37.243414,67.208208]],[[37.230986,67.258151],[37.230978,67.256681],[37.230849,67.255211],[37.229918,67.251821],[37.229833,67.251713],[37.229628,67.25166],[37.229073,67.251756],[37.223964,67.254632],[37.22246,67.254943]],[[37.287507,67.28552],[37.286773,67.285391],[37.276213,67.284908],[37.275991,67.284822],[37.274983,67.283868],[37.274847,67.283492]],[[37.253278,67.322792],[37.255661,67.323854],[37.255857,67.323854],[37.256412,67.323543],[37.256694,67.323543],[37.257002,67.323929],[37.257625,67.324337],[37.258949,67.32542],[37.259845,67.326354],[37.261613,67.326053],[37.26303,67.325914],[37.263542,67.325785],[37.264106,67.325839],[37.26531,67.326477]],[[37.216403,67.296238],[37.216847,67.296259],[37.217223,67.29642],[37.217488,67.296753],[37.2183,67.298309],[37.218462,67.299188],[37.218462,67.300057],[37.218172,67.301463],[37.21818,67.301881],[37.218334,67.30216],[37.218659,67.302396],[37.219154,67.302514],[37.22469,67.30363],[37.225425,67.303641]],[[37.300275,67.203554],[37.296793,67.203026],[37.29489,67.202843],[37.294557,67.202736],[37.294181,67.202522],[37.288881,67.198648],[37.288753,67.198455],[37.288685,67.198101]],[[37.242355,67.314241],[37.244089,67.313286],[37.252655,67.308866],[37.253295,67.308619],[37.253697,67.308555],[37.254269,67.308576]],[[37.263158,67.262303],[37.263261,67.262335],[37.263978,67.263011],[37.26426,67.263343],[37.265293,67.263279],[37.265788,67.263612],[37.266377,67.263794],[37.268153,67.263783],[37.268845,67.263966],[37.269314,67.266304],[37.269383,67.266433],[37.270612,67.266433],[37.271876,67.266583],[37.272439,67.266583],[37.273771,67.266315],[37.273916,67.266347]],[[37.300275,67.221118],[37.296904,67.223657],[37.29023,67.22782],[37.290127,67.227842],[37.289547,67.226565]],[[37.22278,67.324219],[37.222196,67.31953],[37.222238,67.318876],[37.222392,67.318715],[37.222426,67.318522],[37.221615,67.315904],[37.221444,67.3157],[37.220624,67.314295],[37.220051,67.313104],[37.219795,67.311484],[37.219718,67.309831]],[[37.255131,67.280273],[37.255242,67.282526],[37.255328,67.282805],[37.25549,67.282923],[37.258701,67.282881],[37.262996,67.283256],[37.26531,67.283525]],[[37.262159,67.242444],[37.262125,67.243055],[37.262236,67.243098],[37.262159,67.243624],[37.262074,67.246048],[37.262202,67.246563],[37.262048,67.24725],[37.262099,67.24798],[37.261895,67.24902],[37.261852,67.249943],[37.261895,67.250694],[37.261596,67.252282],[37.261732,67.254717],[37.261724,67.254975],[37.261587,67.255565],[37.261408,67.255865],[37.261493,67.257121]],[[37.280891,67.244503],[37.28107,67.243334],[37.281625,67.241929],[37.281651,67.240909],[37.281728,67.240502],[37.281531,67.239697],[37.281506,67.23915],[37.281625,67.236682],[37.281267,67.235041],[37.281241,67.234032],[37.281139,67.233925],[37.280003,67.23429],[37.278108,67.235051]],[[37.237994,67.280273],[37.245626,67.284597],[37.247744,67.285713],[37.248752,67.286314],[37.248846,67.286303]]];
 const root=$('.canvas'), overlay=document.createElement('canvas');
 overlay.className='life';overlay.setAttribute('aria-hidden','true');map.getPane('mapPane').append(overlay);
 const button=document.createElement('button');button.className='playCity';root.append(button);
 const ctx=overlay.getContext('2d'), palette=['#c04a31','#005960','#f8f6db','#b5781b','#345a83','#fffdf5','#664f43'];
 let running=!fast(),clock=0,last=0,raf=0,paths=[],w,h,drag=false;
 const plane=new Path2D('M24 0 Q24 -3 14 -3 L6 -3 -6 -20 -10 -20 -5 -3 -15 -2 -20 -8 -22 -8 -20 0 -22 8 -20 8 -15 2 -5 3 -10 20 -6 20 6 3 14 3 Q24 3 24 0Z');
 const cloud=document.createElement('canvas');cloud.width=360;cloud.height=172;
 const c=cloud.getContext('2d');
 for(const [x,y,r] of [[65,109,58],[125,81,71],[189,68,67],[245,100,65],[300,118,42],[172,120,52],[102,120,45],[229,133,35]]){
  const g=c.createRadialGradient(x,y-8,4,x,y,r);g.addColorStop(0,'#fffefa');g.addColorStop(.56,'#fffefbe6');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function resize(){
  w=map.getSize().x;h=map.getSize().y;
  L.DomUtil.setPosition(overlay,map.containerPointToLayerPoint([0,0]));
  overlay.style.width=w+'px';overlay.style.height=h+'px';
  const d=Math.min(2,devicePixelRatio||1);overlay.width=w*d;overlay.height=h*d;ctx.setTransform(d,0,0,d,0,0);
  paths=roads.map((road,id)=>{
   let pts=road.map(p=>map.latLngToContainerPoint(p)),segments=[],length=0;
   for(let i=1;i<pts.length;i++){
    const a=pts[i-1],b=pts[i],n=a.distanceTo(b);if(n<.5)continue;
    segments.push({a,b,n,at:length,angle:Math.atan2(b.y-a.y,b.x-a.x)});length+=n
   }
   return {segments,length,id}
  }).filter(p=>p.length>42);
  drag=false;draw()
 }
 function car(x,y,angle,id,scale){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
  ctx.fillStyle='#452a2166';ctx.fillRect(-7,-2,15,6);
  ctx.fillStyle=palette[id%palette.length];ctx.strokeStyle='#48382a';ctx.lineWidth=.8;
  ctx.beginPath();ctx.roundRect(-7,-3.4,14,6.8,2.2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#273d46';ctx.fillRect(1,-2.6,2.5,5.2);ctx.fillRect(-4.8,-2.5,1.5,5);
  ctx.fillStyle='#ffffffbb';ctx.fillRect(-2.5,-2,3,1.1);ctx.fillStyle='#fff5aa';ctx.fillRect(5.5,-2.5,1.3,1.4);ctx.fillRect(5.5,1.1,1.3,1.4);ctx.restore()
 }
 function draw(){
  ctx.clearRect(0,0,w,h);if(drag)return;
  for(const {segments,length,id} of paths){
   const count=Math.min(9,Math.ceil(length/190));
   for(let k=0;k<count;k++){
    const phase=(clock*(11+id%8)+(id*.618033+k/count)*length)%length,dist=id%2?length-phase:phase;
    const p=segments.find(s=>s.at+s.n>=dist);if(!p)continue;
    const u=(dist-p.at)/p.n,x=p.a.x+(p.b.x-p.a.x)*u,y=p.a.y+(p.b.y-p.a.y)*u;
    if(x<-10||x>w+10||y<-10||y>h+10)continue;
    ctx.globalAlpha=Math.min(1,dist/9,(length-dist)/9);
    car(x,y,p.angle+(id%2?Math.PI:0),id+k,w<600?.72:1)
   }
  }
  ctx.globalAlpha=1;
  const span=w+160,f=((clock*(w<600?22:37)+span*.24)%span)/span;
  const x=f*span-80,y=h*(.41-.3*f+.045*Math.sin(f*Math.PI));
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(h*(-.3+.045*Math.PI*Math.cos(f*Math.PI)),span));ctx.scale(w<600?.76:1.04,w<600?.76:1.04);
  ctx.fillStyle='#3d332a35';ctx.translate(5,11);ctx.fill(plane);ctx.translate(-5,-11);
  ctx.fillStyle='#fffdf6';ctx.strokeStyle='#305760';ctx.lineWidth=1.15;ctx.fill(plane);ctx.stroke(plane);
  ctx.fillStyle='#19656b';ctx.fillRect(-15,-1,28,2);ctx.fillRect(-20,-2,5,4);ctx.fillStyle='#a84822';ctx.fillRect(-9,-19,4,3);ctx.fillRect(-9,16,4,3);ctx.restore();
  for(const [i,base] of [.15,.73,.48,.84,.31].entries()){
    const size=(w<600?96:175)*(1+.2*(i%3));
    const x=((clock*(4+i)+(.36+i*.376)*(w+size))%(w+size))-size;
    const y=base*h+Math.sin(clock/7+i)*9-size*.2;
    ctx.globalAlpha=mode===2?.7:.52;ctx.drawImage(cloud,x,y,size,size*.48)
  }
  ctx.globalAlpha=1
 }
 function tick(now){
  if(!running||document.hidden)return;
  if(now-last>32){clock+=Math.min(.08,(now-last)/1000);last=now;draw()}
  raf=requestAnimationFrame(tick)
 }
 function label(){
  button.textContent=(running?'Ⅱ  ':'▶  ')+t('Animatsiya','Animation');
  button.setAttribute('aria-pressed',String(running));button.title=t('Tasviriy harakat, real transport kuzatuvi emas','Illustration only, no live tracking')
 }
 function update(){cancelAnimationFrame(raf);label();if(running&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}else ctx.clearRect(0,0,w,h)}
 button.onclick=()=>{running=!running;update()};
 document.addEventListener('visibilitychange',update);
 map.on('movestart zoomstart',()=>{drag=true;ctx.clearRect(0,0,w,h)}).on('moveend resize',()=>{resize();if(!running)ctx.clearRect(0,0,w,h)});
 resize();update();return label
}

 const extra = [
  {name:['Termiz arxeologiya muzeyi','Termez Archaeological Museum'], gps:[37.244247,67.282585],
   history:['Surxon vohasidan topilgan haykallar, sopol buyumlar va tangalar bilan tanishing. Eski Termizga borishdan oldin muzeyga kirish foydali.','Explore sculpture, pottery and coins from the Surkhan oasis before visiting Old Termez.'],source:'https://vici.org/vici/26850/'},
  {name:['Ko‘kildor ota xonaqohi','Kokildor Ota khanqah'],gps:[37.26046,67.29838],
   history:['Sulton Saodat yaqinidagi tarixiy xonaqoh. Peshtoq va ravoqlarni ko‘zdan kechiring.','A historic khanqah near Sultan Saodat. Look for its monumental portal and arches.'],source:'https://yallamaps.uz/uz/surkhandarya-region/org/arkhitekturnyy-pamyatnik-khanaka-kokildor-pl-xmw05my2en9g82dx/'},
  {name:['Termiz temiryo‘l vokzali','Termez railway station'],gps:[37.25085,67.28732],
   history:['Ibn Sino ko‘chasi, 1. Poyezdga chiqishdan oldin chiptadagi vaqt va bekatni tekshiring.','1 Ibn Sino Street. Check your ticket for departure time and station.'],source:'https://orginfo.uz/en/maps/surxondaryo-viloyati/place/osm-w146351193-temir-yol-stansiyasi-vokzal'},
  {name:['Termiz xalqaro aeroporti','Termez International Airport'],gps:[37.28694,67.31228],
   history:['Belgi aeroport hududini ko‘rsatadi. Yo‘lga chiqishda manzil sifatida yo‘lovchilar terminalini tanlang.','The pin marks the airport area. Select the passenger terminal for directions.'],source:'https://orginfo.uz/en/maps/surxondaryo-viloyati/place/osm-r7233105-aeroport-termiz-xalqaro-aeroporti'}
 ];
 const additions=[
 {
  "gps": [
   37.270867,
   67.182396
  ],
  "name": [
   "Chingiztepa qo‘rg‘oni",
   "Chingiztepa fortress"
  ],
  "history": [
   "Eski Termizning qadimiy mudofaa inshootlari joylashgan tepalik.",
   "A hill with the remains of Old Termez’s defences."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/way/499907489"
 },
 {
  "gps": [
   37.264216,
   67.192102
  ],
  "name": [
   "Eski Termiz arki",
   "Old Termez citadel"
  ],
  "history": [
   "Amudaryo yaqinidagi qadimiy shahar qal’asi qoldiqlari.",
   "Remains of the historic citadel near the Amu Darya."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/way/499907480"
 },
 {
  "gps": [
   37.265588,
   67.190051
  ],
  "name": [
   "Chillaxona g‘orlari",
   "Chillakhana caves"
  ],
  "history": [
   "Al-Hakim at-Termiziy majmuasi yonidagi g‘orlar.",
   "Cave chambers beside the Al-Hakim al-Tirmidhi complex."
  ],
  "group": 2,
  "source": "https://www.openstreetmap.org/node/4464306925"
 },
 {
  "gps": [
   37.294073,
   67.155657
  ],
  "name": [
   "Zul-Kifl maqbarasi",
   "Zul-Kifl mausoleum"
  ],
  "history": [
   "Payg‘ambar orolidagi ziyoratgoh. Borishdan oldin kirish ruxsatini aniqlang.",
   "A shrine on Aral Paygambar island. Confirm access in advance."
  ],
  "group": 2,
  "source": "https://www.openstreetmap.org/node/4910926006"
 },
 {
  "gps": [
   37.277298,
   67.201695
  ],
  "name": [
   "Chor Sutun masjidi va minorasi",
   "Chor Sutun mosque and minaret"
  ],
  "history": [
   "Eski Termizdagi masjid va minora qoldiqlari.",
   "The remains of a mosque and minaret in Old Termez."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/7425009724"
 },
 {
  "gps": [
   37.278338,
   67.195527
  ],
  "name": [
   "Qadimiy cherkov qoldiqlari",
   "Early church ruins"
  ],
  "history": [
   "Eski Termiz arxeologik hududidagi xarobalar.",
   "Ruins in the Old Termez archaeological area."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/13041132201"
 },
 {
  "gps": [
   37.26714,
   67.189907
  ],
  "name": [
   "Eski Termiz arxeologiya muzeyi",
   "Old Termez archaeological museum"
  ],
  "history": [
   "Termiz ota majmuasi yaqinidagi muzey. Shahar markazidagi muzey bilan adashtirmang.",
   "Museum near the Termiz Ota complex, separate from the downtown museum."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/way/493758368"
 },
 {
  "gps": [
   37.286586,
   67.191968
  ],
  "name": [
   "Fayoztepa muzeyi",
   "Fayaz Tepe museum"
  ],
  "history": [
   "Fayoztepa majmuasi yonidagi muzey. Kirish vaqtini oldindan aniqlang.",
   "Museum beside the monastery. Check visiting hours in advance."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/way/1093087259"
 },
 {
  "gps": [
   37.261709,
   67.229822
  ],
  "name": [
   "Zurmala manzarasi",
   "Zurmala viewpoint"
  ],
  "history": [
   "Stupani uzoqdan kuzatish mumkin bo‘lgan nuqta.",
   "A viewpoint for seeing the stupa from a distance."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/node/11816186569"
 },
 {
  "gps": [
   37.214868,
   67.257497
  ],
  "name": [
   "Termiz hayvonot bog‘i",
   "Termez Zoo"
  ],
  "history": [
   "Shaharning janubi-g‘arbidagi hayvonot bog‘i. Oilaviy tashrif uchun vaqt ajrating.",
   "A family outing in the southwest of the city."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/way/492497035"
 },
 {
  "gps": [
   37.241242,
   67.286169
  ],
  "name": [
   "Do‘stlik istirohat bog‘i",
   "Do‘stlik Park"
  ],
  "history": [
   "Muzey va teatr yaqinidagi sayr maskani.",
   "A park within walking distance of the museum and theatre."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/way/146349671"
 },
 {
  "gps": [
   37.218415,
   67.270625
  ],
  "name": [
   "Bobur bog‘i",
   "Bobur Park"
  ],
  "history": [
   "Alpomish stadioni yaqinida dam olish va sayr qilish joyi.",
   "A green space near Alpomish Stadium."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/way/786294993"
 },
 {
  "gps": [
   37.232743,
   67.313313
  ],
  "name": [
   "Amudaryo dam olish maskani",
   "Amu Darya recreation park"
  ],
  "history": [
   "Shaharning sharqidagi oilaviy dam olish maskani.",
   "A recreation park on the east side of Termez."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/way/592714575"
 },
 {
  "gps": [
   37.227237,
   67.277652
  ],
  "name": [
   "Markazdagi attraksionlar bog‘i",
   "Central amusement park"
  ],
  "history": [
   "Markazdagi attraksionlar hududi. Ish vaqtini joyida aniqlang.",
   "Central amusement area. Check operating hours locally."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/way/497024125"
 },
 {
  "gps": [
   37.24002,
   67.285107
  ],
  "name": [
   "Surxondaryo musiqali drama teatri",
   "Surkhandarya musical drama theatre"
  ],
  "history": [
   "Mahalliy sahna san’ati bilan tanishing. Spektakl vaqtini afishadan tekshiring.",
   "Check the playbill for local theatre performances."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/way/627629552"
 },
 {
  "gps": [
   37.215221,
   67.271363
  ],
  "name": [
   "Viloyat qo‘g‘irchoq teatri",
   "Regional puppet theatre"
  ],
  "history": [
   "Bolalar va oilalar uchun sahna tomoshalari.",
   "Puppet performances for children and families."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/way/494084460"
 },
 {
  "gps": [
   37.215571,
   67.271244
  ],
  "name": [
   "Surxondaryo filarmoniyasi",
   "Surkhandarya Philharmonic"
  ],
  "history": [
   "Konsert dasturi va chipta mavjudligini oldindan tekshiring.",
   "Check the concert schedule and ticket availability before visiting."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/way/494084462"
 },
 {
  "gps": [
   37.216547,
   67.271401
  ],
  "name": [
   "Alpomish stadioni",
   "Alpomish Stadium"
  ],
  "history": [
   "Sport tadbirlari o‘tkaziladigan stadion.",
   "A venue for local sporting events."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/way/244273033"
 },
 {
  "gps": [
   37.20788,
   67.28256
  ],
  "name": [
   "Murch bobo jome masjidi",
   "Murch Bobo mosque"
  ],
  "history": [
   "Faol masjid. Tashrifda namoz vaqti va odob qoidalariga rioya qiling.",
   "An active mosque. Respect prayer times and local etiquette."
  ],
  "group": 2,
  "source": "https://www.openstreetmap.org/way/494781923"
 },
 {
  "gps": [
   37.247055,
   67.324116
  ],
  "name": [
   "Manguzar jome masjidi",
   "Manguzar mosque"
  ],
  "history": [
   "Tashrifni namoz vaqtiga moslang.",
   "Respect prayer times when planning your visit."
  ],
  "group": 2,
  "source": "https://www.openstreetmap.org/way/544399087"
 },
 {
  "gps": [
   37.211885,
   67.268658
  ],
  "name": [
   "Sobiq Qozon ibodat uyi",
   "Former Kazan prayer house"
  ],
  "history": [
   "Tarixiy ibodat uyi. Ichkariga kirish imkonini oldindan tekshiring.",
   "A former prayer house. Check access before visiting."
  ],
  "group": 2,
  "source": "https://www.openstreetmap.org/node/4441540592"
 },
 {
  "gps": [
   37.236261,
   67.279544
  ],
  "name": [
   "Termiz kurantlari",
   "Termez clock tower"
  ],
  "history": [
   "Shahar markazidagi soat minorasi.",
   "A clock tower in central Termez."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/node/1300475662"
 },
 {
  "gps": [
   37.240863,
   67.288169
  ],
  "name": [
   "Motamsaro ona haykali",
   "Grieving Mother memorial"
  ],
  "history": [
   "Xotira va ehtirom maskani.",
   "A place of remembrance."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/node/4443815489"
 },
 {
  "gps": [
   37.236417,
   67.288719
  ],
  "name": [
   "Alisher Navoiy haykali",
   "Alisher Navoi monument"
  ],
  "history": [
   "Shoir Alisher Navoiyga bag‘ishlangan yodgorlik.",
   "A monument to the poet Alisher Navoi."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/node/4448645349"
 },
 {
  "gps": [
   37.24452,
   67.282439
  ],
  "name": [
   "Muzey oldidagi sherlar",
   "Museum lion sculptures"
  ],
  "history": [
   "Arxeologiya muzeyi oldidagi sher haykallari.",
   "Lion sculptures outside the archaeological museum."
  ],
  "group": 3,
  "source": "https://www.openstreetmap.org/node/4448635614"
 },
 {
  "gps": [
   37.226931,
   67.279125
  ],
  "name": [
   "I love Termiz — markaz",
   "I love Termiz — centre"
  ],
  "history": [
   "Shahar nomi bilan esdalik surati olish joyi.",
   "A city sign for souvenir photographs."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/node/5922424291"
 },
 {
  "gps": [
   37.244189,
   67.308709
  ],
  "name": [
   "I love Termez — sharq",
   "I love Termez — east"
  ],
  "history": [
   "Shaharning sharqiy qismidagi suratga tushish nuqtasi.",
   "A photo spot in the eastern part of the city."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/node/7037988465"
 },
 {
  "gps": [
   37.240636,
   67.291672
  ],
  "name": [
   "Shahar favvorasi",
   "City fountain"
  ],
  "history": [
   "Do‘stlik bog‘i sharqidagi favvora.",
   "A fountain east of Do‘stlik Park."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/node/6579526686"
 },
 {
  "gps": [
   37.228308,
   67.275083
  ],
  "name": [
   "Favvoralar xiyoboni",
   "Fountain promenade"
  ],
  "history": [
   "Shahar markazidagi favvoralar qatori.",
   "A row of fountains in central Termez."
  ],
  "group": 5,
  "source": "https://www.openstreetmap.org/node/4886587710"
 },
 {
  "gps": [
   37.247632,
   67.309146
  ],
  "name": [
   "Yashil dunyo markaziy dehqon bozori",
   "Yashil Dunyo central market"
  ],
  "history": [
   "Mahalliy meva, sabzavot va boshqa mahsulotlar sotiladigan bozor.",
   "A market for seasonal fruit and local produce."
  ],
  "group": 6,
  "source": "https://www.openstreetmap.org/way/733814493"
 },
 {
  "gps": [
   37.211533,
   67.275291
  ],
  "name": [
   "Dehqon bozori",
   "Farmers’ market"
  ],
  "history": [
   "Mahalliy savdo hayotini kuzatish va xarid qilish uchun bozor.",
   "Explore a local produce market."
  ],
  "group": 6,
  "source": "https://www.openstreetmap.org/node/4198283190"
 },
 {
  "gps": [
   37.277211,
   67.183378
  ],
  "name": [
   "Qoratepa · A majmuasi",
   "Kara Tepe · Complex A"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060047"
 },
 {
  "gps": [
   37.277306,
   67.183428
  ],
  "name": [
   "Qoratepa · B majmuasi",
   "Kara Tepe · Complex B"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060048"
 },
 {
  "gps": [
   37.279275,
   67.18347
  ],
  "name": [
   "Qoratepa · Shimoliy stupa",
   "Kara Tepe · North stupa"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060049"
 },
 {
  "gps": [
   37.278885,
   67.183816
  ],
  "name": [
   "Qoratepa · Sharqiy stupa",
   "Kara Tepe · East stupa"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060050"
 },
 {
  "gps": [
   37.278671,
   67.183455
  ],
  "name": [
   "Qoratepa · Janubiy stupa",
   "Kara Tepe · South stupa"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060051"
 },
 {
  "gps": [
   37.277398,
   67.183104
  ],
  "name": [
   "Qoratepa · C majmuasi",
   "Kara Tepe · Complex C"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060052"
 },
 {
  "gps": [
   37.277431,
   67.182717
  ],
  "name": [
   "Qoratepa · D majmuasi",
   "Kara Tepe · Complex D"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060053"
 },
 {
  "gps": [
   37.277448,
   67.182583
  ],
  "name": [
   "Qoratepa · E majmuasi",
   "Kara Tepe · Complex E"
  ],
  "history": [
   "Qoratepa arxeologik majmuasining bir qismi. Kirish ruxsatini oldindan aniqlang.",
   "Part of the Kara Tepe archaeological complex. Confirm permission before visiting."
  ],
  "group": 1,
  "source": "https://www.openstreetmap.org/node/11636060054"
 }
];
 const points=[...stops,...extra,...additions];
 const categories=[['Barchasi','All'],['Tarix','Heritage'],['Ziyorat','Shrines'],['Madaniyat','Culture'],['Transport','Transport'],['Sayr','Leisure'],['Bozorlar','Markets']];
 const groups=[3,2,1,1,2,1,1,3,2,4,4,...additions.map(p=>p.group)];
 const colors=['','#a04a28','#186567','#455c89','#805b19','#3e783e','#92405e'];
 const symbols=['','M3 20h18M5 20V8h3V5h3v3h2V5h3v3h3v12M10 20v-6h4v6','M4 21v-8h16v8M6 13C3 7 11 6 12 2c1 4 9 5 6 11M10 21v-4h4v4','M2 9l10-6 10 6H2M5 12v6m5-6v6m4-6v6m5-6v6M2 21h20','M5 18h14V6q0-3-3-3H8Q5 3 5 6zM5 11h14M9 15h.5m5 0h.5M8 18l-3 3m11-3 3 3'];
 symbols.push('M12 3 4 13h4l-4 5h16l-4-5h4L12 3zm0 15v4','M4 10v11h16V10M3 10l2-6h14l2 6zM10 21v-7h4v7');
 const iconFor=i=>ic('<path d="'+symbols[groups[i]]+'"/>');
 const note=document.createElement('div');note.className='notice';$('footer').prepend(note);
 const page=document.createElement('link');page.rel='stylesheet';page.href='/assets/city.css?v=unified3';document.head.append(page);
 document.body.className='city';
 const side=$('#plan');
 side.innerHTML='<button class="goTour"></button><div class="searchBox"><input id="search" type="search" autocomplete="off"><div id="filters"></div></div><div id="hits" aria-live="polite"></div><div id="results"></div>';
 const query=$('#search');
 const header=$('#logo');header.innerHTML='<a href="/" class="brandHome">‹ Unistay</a><div id="heading"></div>';
 let group=0,visible=[],pins=[],chosen=-1;
 const norm=s=>s.toLowerCase().replace(/[‘’ʻʼ\x27\s-]/g,'');
 const params=new URLSearchParams(location.search);
 const embeddedView=params.get('embed')==='1';
 document.body.classList.toggle('inPage',embeddedView);
 const packageId=params.get('package');
 const packageView=location.hash.startsWith('#stops=')||!!packageId;
 const fromCampus=!packageView&&params.get('tour')==='terdu';
 const route=fromCampus||packageView;
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const order=fromCampus?stops.map((_,i)=>i):[];
 const cityCount=points.length;
 if(packageView){
   let data=[];
   try{data=JSON.parse(decodeURIComponent(location.hash.slice(7)))}catch{}
   if(Array.isArray(data))for(const p of data.slice(0,50)){
     if(Number.isInteger(p)&&p>=0&&p<cityCount) order.push(p);
     else if(p&&typeof p.name==='string'&&p.name.length<=90&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=85&&Number.isFinite(p.lng)&&Math.abs(p.lng)<=180){
       order.push(points.length);groups.push(3);
       points.push({name:[p.name,p.name],gps:[p.lat,p.lng],custom:true,era:['Turpaket manzili','Tour stop']});
     }
   }
 }
 const regional=order.some(i=>{const [a,b]=points[i].gps;return a<37.19||a>37.31||b<67.12||b>67.36});
 const campusTimes=[tour.time];
 let mins=tour.time.split(':').reduce((h,m)=>h*60+Number(m))+start.stay;
 tour.legs.forEach(([,drive,walk,pause],j)=>{
   mins+=drive+walk;campusTimes.push(at(mins)+' – '+at(mins+stops[j+1].stay));mins+=stops[j+1].stay+pause
 });
 const badge=j=>fromCampus&&!j?'⚑':String(j+(fromCampus?0:1));
 const more=document.createElement('a');more.className='otherMap';more.target='_top';$('footer').prepend(more);
 $('.searchBox').hidden=route;
 $('.goTour').hidden=packageView;
 $('.goTour').onclick=()=>{
   const u=new URL(location.href);
   if(fromCampus)u.searchParams.delete('tour');else u.searchParams.set('tour','terdu');
   u.searchParams.set('lang',lang?'en':'uz');
   location.replace(u.href);
 };
 lang=['en','de'].includes(params.get('lang'))?1:0;
 map=L.map('map',{zoomControl:false,zoomSnap:0.25,attributionControl:true,minZoom:regional?2:10,maxZoom:19});
 map.attributionControl.setPrefix(false);
 L.control.zoom({position:'bottomleft',zoomInTitle:'+',zoomOutTitle:'−'}).addTo(map);
 if(embeddedView)map.scrollWheelZoom.disable();
 if(route&&order.length>1){
   const lines=fromCampus?paths:[order.map(i=>points[i].gps)];
   for(const line of lines){
     L.polyline(line,{color:'#fff7dc',weight:7,interactive:false}).addTo(map);
     L.polyline(line,{color:'#af4020',weight:3.5,dashArray:'8 7',interactive:false}).addTo(map);
   }
 }
 const fit=(animate=true)=>{
   let bounds=L.latLngBounds((visible.length?visible:points.map((_,i)=>i)).map(i=>points[i].gps));
   map.stop().fitBounds(bounds,{paddingTopLeft:[38,90],paddingBottomRight:[38,80],maxZoom:15,animate:animate&&!fast()});
 };
 function show(i,zoom=true){
   const p=points[i]; chosen=i;
   if(zoom)map.stop().flyTo(p.gps,mode===0?14:16,{duration:.75,animate:!fast()});
   if(mobile())$('.canvas').scrollIntoView({block:'start',behavior:fast()?'auto':'smooth'});
   if(p.images){
     info(i);
     if(i===0){$('.details p').textContent=t('Barkamol avlod ko‘chasi, 43. Oltita tarixiy obida bo‘ylab sayohat shu yerdan boshlanadi.','43 Barkamol Avlod Street. The six-site tour starts here.');$('.details dl').remove()}
   }else{
     selected=i;
     card.style.left=map.latLngToContainerPoint(p.gps).x>map.getSize().x/2?'16px':'auto';
     if(p.custom){
       card.innerHTML='<button class="close" onclick="hide()" aria-label="'+t('Yopish','Close')+'">×</button><div class="details"><small>'+v(p.era)+'</small><h2>'+escape(v(p.name))+'</h2><p>'+p.gps.join(', ')+'</p></div>';
     }else card.innerHTML='<button class="close" onclick="hide()" aria-label="'+t('Yopish','Close')+'">×</button><div class="details"><small>'+v(categories[groups[i]])+'</small><h2>'+v(p.name)+'</h2><p>'+v(p.history)+'</p><p><a target="_blank" rel="noopener" href="'+p.source+'">'+t('Manba','Source')+' ↗</a></p></div>';
     card.hidden=false;card.scrollTop=0
   }
   if(p.group===1||p.group===2||i===6) $('.details').insertAdjacentHTML('beforeend','<p>'+t('Tashrifdan avval hududga kirish tartibini gid bilan tekshiring.','Ask a guide about access before visiting.')+'</p>');
   const href=i===10?'https://www.google.com/maps/search/?api=1&query=Termez+International+Airport+terminal':'https://www.google.com/maps/dir/?api=1&destination='+p.gps;
   $('.details').insertAdjacentHTML('beforeend','<a class="direction" target="_blank" rel="noopener" href="'+href+'">'+t('Google Maps’da ochish','Open in Google Maps')+' ↗</a>');
   side.querySelectorAll('.result').forEach(el=>el.classList.toggle('picked',+el.dataset.id===i));
 }
 const baseControls=controls;
 controls=()=>{baseControls();if(regional)$('.ctrl button').remove();$('#reset').textContent=t('Umumiy ko‘rinish','Overview')};
 $('#reset').onclick=()=>{group=0;query.value='';refresh()};
 const originalHide=hide;
 hide=()=>{originalHide();chosen=-1;side.querySelector('.picked')?.classList.remove('picked')};
 function refresh(){
   hide();
   const needle=norm(query.value);
   visible=route?order:points.map((_,i)=>i).filter(i=>(!group||groups[i]===group)&&norm([...points[i].name,...(points[i].title||[]),i===0?'TerDU TerSU':''].join(' ')).includes(needle));
   pins.forEach(p=>p.remove()); pins=[];
   const filters=$('#filters'),results=$('#results');filters.replaceChildren();results.replaceChildren();
   categories.forEach((pair,i)=>{const b=document.createElement('button');b.textContent=v(pair);b.setAttribute('aria-pressed',i===group);b.onclick=()=>{group=i;refresh()};filters.append(b)});
   $('#hits').textContent=visible.length?visible.length+t(' ta joy',' places'):t('Joy topilmadi. Boshqa nomni sinab ko‘ring.','No matches. Try another name.');
   if(route&&visible.length)$('#hits').textContent=fromCampus?tour.time+' – '+at(mins)+' · '+avg():visible.length+t(' ta joy',' stops')+(visible.length>1?t(' · Punktir chiziq tashrif tartibini bildiradi.',' · Dashed line shows visit order.'):'');
   visible.forEach((i,j)=>{
    const p=points[i],name=v(p.name),color=route?'#a53d22':colors[groups[i]];
    const row=document.createElement('button');row.className='result';row.dataset.id=i;
    row.innerHTML='<span class="thumb" style="background:'+color+'"></span><span><b>'+(route?badge(j)+' · ':'')+escape(name)+'</b><small>'+(fromCampus?campusTimes[j]:v(p.era||categories[groups[i]]))+'</small></span>'+arrow;
    if(p.images)row.firstChild.append(photo(p));else row.firstChild.innerHTML=iconFor(i);
    row.onclick=()=>show(i);results.append(row);
    const marker=L.marker(p.gps,{title:name,riseOnHover:true,icon:L.divIcon({className:'cityPoint',iconSize:[30,30],iconAnchor:[15,15],html:'<div style="background:'+color+'">'+iconFor(i)+'</div>'})}).addTo(map);
    const open=()=>{if(!marker.cluster){show(i,false);return}
      hide();map.flyToBounds(L.latLngBounds(marker.cluster.map(p=>p.getLatLng())),{padding:[65,90],maxZoom:19,duration:.65,animate:!fast()})
    };
    marker.on('click',open);marker.getElement().setAttribute('aria-label',name);
    marker.getElement().addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
    pins.push(marker)
   });
   fit(false);labelPins()
 }
 function labelPins(){
   const used=[],size=map.getSize(),buckets=[];
   pins.forEach((pin,j)=>{
    const point=map.latLngToContainerPoint(pin.getLatLng());
    const previous=!route&&buckets.find(b=>b.point.distanceTo(point)<(map.getZoom()<16?34:27));
    const el=pin.getElement();
    el.style.display=previous?'none':'';
    if(previous){previous.list.push(pin);return}
    buckets.push({point,list:[pin],j})
   });
   for(const {list,j} of buckets){
    const first=list[0],el=first.getElement(),i=visible[j];
    first.cluster=list.length>1?list:null;
    el.firstChild.innerHTML=first.cluster?String(list.length):route?badge(j):iconFor(i);
    el.firstChild.classList.toggle('many',!!first.cluster);
    const name=first.cluster?list.length+t(' ta joy · yaqinlashtirish',' places · zoom in'):v(points[i].name);
    el.title=name;el.setAttribute('aria-label',name);
   }
   pins.forEach((pin,j)=>{
    const el=pin.getElement();el.querySelector('span')?.remove();if(el.style.display==='none'||pin.cluster)return;
    const a=map.latLngToContainerPoint(pin.getLatLng());
    if(a.x<0||a.y<0||a.x>size.x||a.y>size.y)return;
    const label=document.createElement('span');label.textContent=visible[j]===0?t('TerDU','TerSU'):v(points[visible[j]].name);el.append(label);
    const w=label.offsetWidth,h=label.offsetHeight;
    for(const [x,y] of [[-w/2,17],[-w/2,-h-18],[18,-h/2],[-w-18,-h/2]]){
      const l=a.x+x,r=l+w,u=a.y+y,b=u+h;
      if(l<6||r>size.x-6||u<61||b>size.y-48||used.some(q=>q.r+4>l&&q.l-4<r&&q.b+3>u&&q.u-3<b)||pins.some(m=>{const z=map.latLngToContainerPoint(m.getLatLng());return z.x+15>l&&z.x-15<r&&z.y+15>u&&z.y-15<b}))continue;
      label.style.left=(15+x)+'px';label.style.top=(15+y)+'px';used.push({l,r,u,b});return;
    }
    label.remove()
   })
 }
 function translate(n){
   const was=chosen;lang=n;note.textContent=t('Bulutlar va transport harakati tasviriy animatsiya. Ayrim obidalarga kirish cheklangan.','Clouds and traffic are simulated. Some sites have restricted access.');document.documentElement.lang=n?'en':'uz';document.title=t('Termiz xaritasi','Termez map')+' — Unistay';
   $('#heading').innerHTML='<h1>'+t('Termiz xaritasi','Termez map')+'</h1>';
   query.placeholder=t('Joy nomini qidiring','Find a place');query.setAttribute('aria-label',query.placeholder);
   $('.goTour').textContent=fromCampus?t('← Barcha joylar','← All places'):t('TerDUdan 6 obida bo‘ylab sayohat →','Six-site tour from TerSU →');
   const back=$('.brandHome');
   back.href=n?'/?lang=en':'/';
   if(packageView){
     $('#heading h1').textContent=t('Turpaket xaritasi','Tour map');
     if(/^[a-z0-9-]{1,64}$/.test(packageId||'')){
       back.href='/turlar/'+packageId+(n?'?lang=en':'')+'#xarita';back.textContent=t('‹ Turpaket','‹ Tour');
     }
   }
   more.href=packageView?'/termiz-xaritasi?lang='+(n?'en':'uz'):'/termiz-xarita/?'+(fromCampus?'tour=terdu&':'')+'lang='+(n?'en':'uz');
   more.textContent=packageView?t('Termiz xaritasi','Termez map'):fromCampus?t('Batafsil reja','Full itinerary'):t('6 yo‘nalish · avvalgi xarita','6 routes · earlier map');
   $('footer button').textContent=t('Suratlar va xarita manbalari','Map and photo credits');
   document.querySelectorAll('.lang button').forEach((b,i)=>{b.onclick=()=>translate(i);b.classList.toggle('current',i===n)});
   controls();motionLabel();refresh();placeLabels();if(was>=0)show(was)
 }
 query.oninput=refresh;
 query.addEventListener('keydown',e=>{if(e.key==='Enter'&&visible.length)show(visible[0])});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 map.on('click',hide).on('moveend',()=>{labelPins();placeLabels()});
 map.on('zoomend',()=>{
  if(mode===0&&map.getZoom()>15){setLayer(1)}
 });
 fit(false);setLayer(regional?1:0);const motionLabel=regional?()=>{}:animateCity();translate(lang);
 page.onload=()=>{map.invalidateSize();fit(false);labelPins()};
 window.addEventListener('resize',()=>{map.invalidateSize();fit(false);labelPins()});
 document.fonts.ready.then(labelPins);
})();
