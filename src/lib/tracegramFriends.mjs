export const FRIENDS=[
  {
    "id": "friend-01",
    "name": "フクロウ",
    "box": [
      29,
      8,
      244,
      231
    ]
  },
  {
    "id": "friend-02",
    "name": "キツネ",
    "box": [
      274,
      7,
      218,
      229
    ]
  },
  {
    "id": "friend-03",
    "name": "ネコ",
    "box": [
      509,
      7,
      217,
      233
    ]
  },
  {
    "id": "friend-04",
    "name": "クマ",
    "box": [
      736,
      9,
      210,
      231
    ]
  },
  {
    "id": "friend-05",
    "name": "ウサギ",
    "box": [
      977,
      8,
      197,
      233
    ]
  },
  {
    "id": "friend-06",
    "name": "イヌ",
    "box": [
      1187,
      25,
      241,
      213
    ]
  },
  {
    "id": "friend-07",
    "name": "ペンギン",
    "box": [
      24,
      255,
      227,
      212
    ]
  },
  {
    "id": "friend-08",
    "name": "ロボット",
    "box": [
      272,
      239,
      208,
      229
    ]
  },
  {
    "id": "friend-09",
    "name": "ヒヨコ",
    "box": [
      496,
      252,
      213,
      212
    ]
  },
  {
    "id": "friend-10",
    "name": "ハムスター",
    "box": [
      719,
      254,
      218,
      212
    ]
  },
  {
    "id": "friend-11",
    "name": "ドラゴン",
    "box": [
      948,
      240,
      240,
      228
    ]
  },
  {
    "id": "friend-12",
    "name": "カエル",
    "box": [
      1212,
      259,
      223,
      204
    ]
  },
  {
    "id": "friend-13",
    "name": "アライグマ",
    "box": [
      18,
      468,
      245,
      212
    ]
  },
  {
    "id": "friend-14",
    "name": "コアラ",
    "box": [
      268,
      474,
      236,
      207
    ]
  },
  {
    "id": "friend-15",
    "name": "シカ",
    "box": [
      510,
      460,
      206,
      225
    ]
  },
  {
    "id": "friend-16",
    "name": "パンダ",
    "box": [
      735,
      466,
      199,
      221
    ]
  },
  {
    "id": "friend-17",
    "name": "リス",
    "box": [
      949,
      479,
      232,
      206
    ]
  },
  {
    "id": "friend-18",
    "name": "ハリネズミ",
    "box": [
      1197,
      479,
      235,
      205
    ]
  },
  {
    "id": "friend-19",
    "name": "ライオン",
    "box": [
      17,
      686,
      234,
      204
    ]
  },
  {
    "id": "friend-20",
    "name": "アザラシ",
    "box": [
      256,
      687,
      210,
      199
    ]
  },
  {
    "id": "friend-21",
    "name": "サル",
    "box": [
      495,
      688,
      209,
      201
    ]
  },
  {
    "id": "friend-22",
    "name": "ヒツジ",
    "box": [
      722,
      691,
      218,
      199
    ]
  },
  {
    "id": "friend-23",
    "name": "ネズミ",
    "box": [
      960,
      693,
      230,
      189
    ]
  },
  {
    "id": "friend-24",
    "name": "トラ",
    "box": [
      1212,
      689,
      214,
      202
    ]
  },
  {
    "id": "friend-25",
    "name": "ゾウ",
    "box": [
      8,
      893,
      244,
      193
    ]
  },
  {
    "id": "friend-26",
    "name": "レッサーパンダ",
    "box": [
      273,
      883,
      215,
      202
    ]
  },
  {
    "id": "friend-27",
    "name": "カワウソ",
    "box": [
      501,
      891,
      206,
      193
    ]
  },
  {
    "id": "friend-28",
    "name": "サメ",
    "box": [
      721,
      903,
      222,
      174
    ]
  },
  {
    "id": "friend-29",
    "name": "ユニコーン",
    "box": [
      953,
      881,
      218,
      201
    ]
  },
  {
    "id": "friend-30",
    "name": "イエティ",
    "box": [
      1190,
      891,
      245,
      193
    ]
  }
];
export const DEFAULT_FRIEND='friend-01';
export const friendById=id=>FRIENDS.find(f=>f.id===id)||FRIENDS[0];
export const validFriend=id=>FRIENDS.some(f=>f.id===id);
export const friendSrc=id=>'/friends/'+friendById(id).id+'.png';
export function readFriend(){try{const id=localStorage.getItem('tracegram_friend');return validFriend(id)?id:DEFAULT_FRIEND}catch{return DEFAULT_FRIEND}}
export function saveFriend(id){if(!validFriend(id))return false;try{localStorage.setItem('tracegram_friend',id)}catch{}return true}
