// Stable indices correspond to web/city.js. Append only.
export const names = [
  "Termiz davlat universiteti",
  "Sulton Saodat majmuasi",
  "Qirqqiz qal’asi",
  "Zurmala minorasi",
  "Termiz ota",
  "Fayoztepa",
  "Qoratepa",
  "Termiz arxeologiya muzeyi",
  "Ko‘kildor ota xonaqohi",
  "Termiz temiryo‘l vokzali",
  "Termiz xalqaro aeroporti",
  "Chingiztepa qo‘rg‘oni",
  "Eski Termiz arki",
  "Chillaxona g‘orlari",
  "Zul-Kifl maqbarasi",
  "Chor Sutun masjidi va minorasi",
  "Qadimiy cherkov qoldiqlari",
  "Eski Termiz arxeologiya muzeyi",
  "Fayoztepa muzeyi",
  "Zurmala manzarasi",
  "Termiz hayvonot bog‘i",
  "Do‘stlik istirohat bog‘i",
  "Bobur bog‘i",
  "Amudaryo dam olish maskani",
  "Markazdagi attraksionlar bog‘i",
  "Surxondaryo musiqali drama teatri",
  "Viloyat qo‘g‘irchoq teatri",
  "Surxondaryo filarmoniyasi",
  "Alpomish stadioni",
  "Murch bobo jome masjidi",
  "Manguzar jome masjidi",
  "Sobiq Qozon ibodat uyi",
  "Termiz kurantlari",
  "Motamsaro ona haykali",
  "Alisher Navoiy haykali",
  "Muzey oldidagi sherlar",
  "I love Termiz — markaz",
  "I love Termez — sharq",
  "Shahar favvorasi",
  "Favvoralar xiyoboni",
  "Yashil dunyo markaziy dehqon bozori",
  "Dehqon bozori",
  "Qoratepa · A majmuasi",
  "Qoratepa · B majmuasi",
  "Qoratepa · Shimoliy stupa",
  "Qoratepa · Sharqiy stupa",
  "Qoratepa · Janubiy stupa",
  "Qoratepa · C majmuasi",
  "Qoratepa · D majmuasi",
  "Qoratepa · E majmuasi"
];

const defaults = {
  termiz: [1,7],
  'termiz-6-yonalish': [2,1,3,5,6,4],
  'termiz-buddaviy-meros': [5,7],
  'termiz-ziyorat': [4,{name:'Imom at-Termiziy maqbarasi',lat:37.67575,lng:67.07931}],
  'kampirtepa-qirq-qiz': [{name:'Kampirtepa',lat:37.410473,lng:67.027992},2],
  boysun: [{name:'Boysun',lat:38.204089,lng:67.20336}],
  'darband-omonxona': [{name:'Darband',lat:38.180382,lng:67.033485},{name:'Omonxona',lat:38.23691,lng:67.316142}],
};

export function parseStops(raw) {
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list) || list.length > 50) return null;
    const valid = list.every(p => Number.isInteger(p) ? p >= 0 && p < names.length :
      p && typeof p.name === 'string' && p.name.trim() && p.name.length <= 90 &&
      !/[<>]/.test(p.name) && Number.isFinite(p.lat) && Math.abs(p.lat)<=85 &&
      Number.isFinite(p.lng) && Math.abs(p.lng)<=180);
    if (!valid) return null;
    return list.map(p => typeof p === 'number' ? p : {name:p.name.trim(), lat:p.lat, lng:p.lng});
  } catch { return null; }
}

export function stopsFor(tour) {
  const stored = JSON.parse(tour?.translations || '{}')?.mapStops;
  return stored === undefined ? defaults[tour?.id] ?? [] : parseStops(JSON.stringify(stored)) ?? [];
}
