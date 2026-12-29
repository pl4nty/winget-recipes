export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-for-oracle-release-note',
		regex: /Navicat for Oracle \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
	},
	urls: [
		'https://download3.navicat.com/download/navicat{captures.major}_ora_es_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_en_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_cs_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_ct_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_id_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_jp_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_de_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_ru_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_pl_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_fr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_kr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_ora_th_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/products/navicat-for-oracle-release-note',
	},
});
