export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-for-mysql-release-note',
		regex: /Navicat for MySQL \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
	},
	urls: [
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_es_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_en_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_cs_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_ct_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_id_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_jp_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_de_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_ru_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_pl_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_fr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_kr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_mysql_th_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/products/navicat-for-mysql-release-note',
	},
});
