import {
  AdminHierarchyLevel,
  CorridorMeta,
  HistoricalEraMeta,
  MacroRegionId,
  MacroRegionMeta,
  Lens,
} from '../types/atlas';

export const MACRO_REGIONS: MacroRegionMeta[] = [
  {
    id: 'norte',
    nameKo: '북부 · 노르트',
    nameLocal: 'Norte',
    subtitle: '건국의 요람 · 도루 와인 · 섬유·IT 산업벨트',
    description:
      '포르투갈 왕국의 발상지(기마랑이스·브라가)이자 제2도시 포르투를 품은 북부 산악·해안 지대입니다. 도루강 계곡의 포트와인, 비아나 두 카스텔루의 조선·해양 전통, 브라가·포르투의 첨단 제조·스타트업이 공존합니다.',
    color: '#059669',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-800',
    borderClass: 'border-emerald-200',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    id: 'centro',
    nameKo: '중부 · 센트루',
    nameLocal: 'Centro',
    subtitle: '유럽 최고(最古) 대학 · 세라 다 에스트렐라 · 수도원 회랑',
    description:
      '코임브라 대학을 중심으로 한 학문과 지성의 고장이자, 본토 최고봉 세라 다 에스트렐라(1,993m)와 아베이루 석호, 바탈랴·알코바사·토마르 세계유산 수도원이 밀집한 중부 권역입니다.',
    color: '#2563eb',
    bgClass: 'bg-blue-50',
    textClass: 'text-blue-800',
    borderClass: 'border-blue-200',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
  },
  {
    id: 'lisboa_tejo',
    nameKo: '리스본 · 테주',
    nameLocal: 'Lisboa e Vale do Tejo',
    subtitle: '유라시아 서단 수도 · 대항해 출발지 · 정치·금융 중심',
    description:
      '테주강 하구 천혜의 양항 리스본을 중심으로 행정·금융·문화가 집약된 수도 권역입니다. 벨렝 지구에서 대항해시대 선단이 출항했고, 세투발 반도·시네스 항만과 산타렝의 테주 평야가 연결됩니다.',
    color: '#d97706',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-800',
    borderClass: 'border-amber-200',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    id: 'alentejo_algarve',
    nameKo: '알렌테주 · 알가르브',
    nameLocal: 'Alentejo & Algarve',
    subtitle: '코르크 평원 · 사그레스 항해학교 · 지중해성 해안',
    description:
      '테주강 이남의 광활한 코르크 참나무 평원(알렌테주)과 남단 알가르브 황금빛 절벽 해안을 아우릅니다. 세계 코르크 생산의 절반 이상을 담당하며, 엔히크 항해왕의 사그레스 거점이 자리합니다.',
    color: '#dc2626',
    bgClass: 'bg-rose-50',
    textClass: 'text-rose-800',
    borderClass: 'border-rose-200',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  {
    id: 'ilhus',
    nameKo: '대서양 자치구',
    nameLocal: 'Regiões Autónomas',
    subtitle: '아소르스 9개 화산섬 · 마데이라 · 대서양 전략 거점',
    description:
      '대서양 한가운데 자리한 아소르스(9개 섬)와 마데이라 두 자치구입니다. 15세기 포르투갈 대항해의 첫 해외 식민·보급 기지였으며, 오늘날 고유 자치정부와 의회를 둔 해양 생태·관광 보고입니다.',
    color: '#7c3aed',
    bgClass: 'bg-violet-50',
    textClass: 'text-violet-800',
    borderClass: 'border-violet-200',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
  },
];

export const MACRO_REGION_MAP: Record<MacroRegionId, MacroRegionMeta> = MACRO_REGIONS.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<MacroRegionId, MacroRegionMeta>
);

export const LENS_OPTIONS: {
  id: Lens;
  label: string;
  shortLabel: string;
  description: string;
  guideTitle: string;
  guideBody: string;
}[] = [
  {
    id: 'none',
    label: '기본 행정지도',
    shortLabel: '기본 지도',
    description: '18개 현(Distrito)과 2개 대서양 자치구를 5대 권역 색상으로 탐색합니다.',
    guideTitle: '포르투갈 20개 행정단위 (18 현 + 2 자치구) 기본 탐색',
    guideBody:
      '포르투갈 본토는 전통적인 18개 현(Distrito)으로, 대서양 도서 지역은 2개 자치구(아소르스·마데이라)로 구분됩니다. 지도에서 지역이나 도시 마커를 클릭해 역사·인구·산업·한국과의 인연을 살펴보세요.',
  },
  {
    id: 'discoveries',
    label: '대항해시대·해양제국',
    shortLabel: '대항해 거점',
    description: '1415년 세우타 정복부터 바스쿠 다 가마·마젤란 항로까지 해양 제국의 거점을 조망합니다.',
    guideTitle: '대항해시대(Era dos Descobrimentos) 해양 네트워크',
    guideBody:
      '엔히크 항해왕의 사그레스·라고스(파루)에서 시작해 마데이라·아소르스를 전진기지로 삼고, 리스본 벨렝과 포르투에서 출항한 카라벨 선단이 인도·브라질·동아시아를 연결한 항해 거점을 강조합니다.',
  },
  {
    id: 'history',
    label: '건국·카네이션 혁명',
    shortLabel: '역사 시기',
    description: '1143년 왕국 건국, 대항해, 1755년 대지진과 제국, 1974년 카네이션 혁명까지 시대별 핵심 무대를 봅니다.',
    guideTitle: '포르투갈 현대사·왕국사를 관통하는 4대 역사 시기',
    guideBody:
      '기마랑이스·코임브라의 중세 건국기(1143~), 대항해 황금기(1415~), 1755년 리스본 대지진과 폼발 후작의 근대화, 1974년 4월 25일 무혈 카네이션 혁명과 EU 가입까지 지역별 역사적 역할을 구분해 보여줍니다.',
  },
  {
    id: 'corridors',
    label: '와인·코르크·산업축',
    shortLabel: '산업·물류축',
    description: '도루 와인, 대서양 해안 공업·테크 벨트, 알렌테주 코르크, 남부 관광 회랑을 확인합니다.',
    guideTitle: '포르투갈 핵심 경제·와인·물류 회랑(Corridors)',
    guideBody:
      '리스본–포르투 고속철·고속도로(A1) 축, 도루강 포트와인 산지, 아베이루–브라가 첨단 제조 벨트, 시네스(세투발) 대서양 심수항, 알렌테주 코르크·재생에너지 벨트 등 산업 지형을 시각화합니다.',
  },
  {
    id: 'unesco',
    label: '유네스코 세계유산',
    shortLabel: '세계유산',
    description: '17개 유네스코 세계유산과 아줄레주·파두 등 인류무형문화유산 분포를 확인합니다.',
    guideTitle: '인구 1,000만 명 나라에 17개 유네스코 세계유산',
    guideBody:
      '기마랑이스·포르투·코임브라·신트라·벨렝·바탈랴·알코바사·토마르·에보라·엘바스·포즈 코아 암각화·아소르스 피쿠섬 포도밭·마데이라 라우리실바 원시림까지 국토 전역의 세계유산 밀집도를 보여줍니다.',
  },
  {
    id: 'korea',
    label: '한국과의 인연',
    shortLabel: '한-포르투갈',
    description: '16세기 최초의 코레아 서양 기록부터 카르발류, 파울루 벤투, 한류·직항 교류까지 짚어봅니다.',
    guideTitle: '16세기 해양 교류에서 현대 축구·문화까지, 한국과 포르투갈',
    guideBody:
      '포르투갈 항해사·선교사들이 서양 세계에 "Coréia/Corea"를 처음 전한 16세기 기록부터, 빈센트 카르발류·페르낭 멘데스 핀투, 2022 카타르 월드컵 파울루 벤투 감독과 포르투·리스본의 한국인 교류사를 조망합니다.',
  },
];

export const HISTORICAL_ERAS: HistoricalEraMeta[] = [
  {
    id: 'foundation',
    label: '건국과 레콩키스타',
    period: '1143 ~ 1385',
    color: '#059669',
    summary: '아폰수 엔히크스 초대 국왕의 독립 선포(기마랑이스·브라가), 코임브라 천도, 알주바호타 전투(레이리아)로 이베리아 서부 영토 확정.',
  },
  {
    id: 'discoveries',
    label: '대항해 황금기',
    period: '1415 ~ 1580',
    color: '#2563eb',
    summary: '마데이라·아소르스 개척, 사그레스 항해 거점, 바스쿠 다 가마 인도 항로 개척(1498), 브라질·마카오·나가사키까지 세계 최초의 글로벌 해양제국 건설.',
  },
  {
    id: 'earthquake_empire',
    label: '대지진·근대화와 제국',
    period: '1755 ~ 1910',
    color: '#d97706',
    summary: '1755년 리스본 대지진 이후 폼발 후작의 계몽주의 재건(바이샤 격자 도시), 나폴레옹 침공과 브라질 왕실 천도, 1910년 공화정 수립.',
  },
  {
    id: 'republic_carnation',
    label: '카네이션 혁명과 현대 EU',
    period: '1974 ~ 현재',
    color: '#dc2626',
    summary: '1974년 4월 25일 무혈 카네이션 혁명으로 살라자르 독재 종식 및 탈식민지화, 1986년 EC(현 EU) 가입, 대서양 재생에너지·테크 허브 도약.',
  },
];

export const CORRIDORS: CorridorMeta[] = [
  {
    id: 'atlantic_axis',
    nameKo: '리스본-포르투 대서양 축 (A1)',
    subtitle: '인구·GDP의 70%가 집약된 서부 해안 코리도',
    color: '#d97706',
    description: '리스본·레이리아·코임브라·아베이루·포르투·브라가를 남북으로 잇는 포르투갈 경제의 대동맥입니다.',
    unitIds: ['lisboa', 'leiria', 'coimbra', 'aveiro', 'porto', 'braga'],
  },
  {
    id: 'douro_wine',
    nameKo: '도루 밸리 와인·유산 회랑',
    subtitle: '세계 최초의 법정 와인 원산지(1756)',
    color: '#7c3aed',
    description: '스페인 국경에서 포르투 대서양 하구까지 이어지는 계단식 포도밭과 포트와인·비뉴 베르드 산지입니다.',
    unitIds: ['porto', 'vila_real', 'braganca', 'viseu', 'viana_do_castelo'],
  },
  {
    id: 'sines_cork',
    nameKo: '시네스 항만·알렌테주 코르크 벨트',
    subtitle: '대서양 심수항 물류와 세계 1위 코르크·태양광 산지',
    color: '#059669',
    description: '세투발 반도·시네스 심수항에서 에보라·베자·포르탈레그르로 이어지는 물류·코르크·올리브·신재생 벨트입니다.',
    unitIds: ['setubal', 'evora', 'beja', 'portalegre', 'santarem'],
  },
  {
    id: 'algarve_atlantic',
    nameKo: '남부 알가르브 · 대서양 해양 회랑',
    subtitle: '유럽 대표 휴양 해안과 대서양 마카로네시아 도서',
    color: '#0284c7',
    description: '파루(알가르브)의 관광·해양레저 산업과 아소르스·마데이라의 생태관광·대서양 우주·해양 연구 네트워크를 잇습니다.',
    unitIds: ['faro', 'madeira', 'acores'],
  },
];

export const ADMIN_HIERARCHY_LEVELS: AdminHierarchyLevel[] = [
  {
    tier: 'Tier 1',
    nameKo: '국가 (포르투갈 공화국)',
    nameLocal: 'República Portuguesa',
    count: '1개국 (본토 + 2개 자치구)',
    role: '리스본 소재 중앙정부·단원제 공화국 의회(Assembleia da República)',
    examples: '이원집정부제(직선 대통령 + 총리 내각)',
  },
  {
    tier: 'Tier 2',
    nameKo: '본토 현(Distritos) · 대서양 자치구',
    nameLocal: '18 Distritos + 2 Regiões Autónomas',
    count: '20개 단위 (본토 18현 + 자치구 2)',
    role: '본토 18현은 전통 지리·선거구·사법·경찰 관할 기준, 2개 자치구는 입법·행정 자치권 보유',
    examples: '리스본 현, 포르투 현, 코임브라 현 / 아소르스 자치구, 마데이라 자치구',
  },
  {
    tier: 'Tier 3',
    nameKo: '자치시 (Concelhos / Municípios)',
    nameLocal: 'Municípios (Concelhos)',
    count: '전국 308개',
    role: '포르투갈 실질 지방자치의 핵심 단위(시청 Câmara Municipal 및 시의회)',
    examples: '리스본시, 포르투시, 기마랑이스시, 신트라시, 푼샬시',
  },
  {
    tier: 'Tier 4',
    nameKo: '교구·읍면 (Freguesias)',
    nameLocal: 'Freguesias',
    count: '전국 3,091개',
    role: '가톨릭 본당에서 유래한 최말단 생활·주민자치 행정 단위',
    examples: '알파마(Santa Maria Maior), 벨렝(Belém), 세(Sé)',
  },
];

export const KOREA_PORTUGAL_OVERVIEW = [
  {
    era: '16세기 (1540s~1590s)',
    title: '서양에 "코레아"를 처음 알린 포르투갈 항해·선교 기록',
    detail:
      '페르낭 멘데스 핀투의 『동양편력기』와 디오구 두 쿠투, 포르투갈 지도 제작자 페르낭 바즈 도우라두·루이스 테이셰이라(1595년 "Ilha de Corea" 표기) 등이 한반도를 유럽 지도에 최초로 정식 등장시켰습니다.',
  },
  {
    era: '1590년대 임진왜란기',
    title: '루이스 프로이스와 16세기 조선 포로들의 마카오·리스본 행적',
    detail:
      '포르투갈 예수회 선교사들은 임진왜란 시기 일본으로 끌려간 조선인들과 접촉했고, 조선인 소년 빈센트(권 빈센트) 등 일부는 마카오를 거쳐 아시아·유럽 가톨릭 네트워크에 기록을 남겼습니다.',
  },
  {
    era: '1961년 수교 ~ 2002·2022',
    title: '외교 수교와 축구로 이어진 깊은 인연',
    detail:
      '1961년 한-포르투갈 수교 이후 2002 한일 월드컵 조별리그 맞대결에 이어, 2022 카타르 월드컵에서는 리스본 출신 파울루 벤투 감독이 한국 대표팀을 16강으로 이끌며 포르투갈전 2-1 역전승의 드라마를 썼습니다.',
  },
  {
    era: '현대 (2020s)',
    title: '리스본·포르투 한류와 직항·재생에너지 협력',
    detail:
      '산티아고 순례길(포르투갈 길)과 리스본·포르투·신트라 한국인 여행객 급증, 대한항공 리스본 전세기·직항 추진, 포르투갈 해상풍력·태양광 및 IT 웹서밋(Web Summit) 교류가 활발합니다.',
  },
];
