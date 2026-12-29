export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-premium-release-note',
		regex: /Navicat Premium \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
	},
	urls: [
		'https://download3.navicat.com/download/navicat{captures.major}_premium_es_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_en_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_cs_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_ct_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_id_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_jp_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_de_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_ru_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_pl_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_fr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_kr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_premium_th_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/products/navicat-premium-release-note',
	},
});
