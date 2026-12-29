export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-for-mongodb-release-note',
		regex: /Navicat for MongoDB \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
	},
	urls: [
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_es_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_en_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_cs_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_ct_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_id_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_jp_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_de_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_ru_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_pl_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_fr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_kr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mongodb_th_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/products/navicat-for-mongodb-release-note',
	},
});
