export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-for-sqlserver-release-note',
		regex: /Navicat for SQL Server \(Windows\) version (?<version>(?<major>\d+)\.\d+\.\d+)</i,
	},
	urls: [
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_es_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_en_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_cs_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_ct_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_id_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_jp_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_de_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_ru_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_pl_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_fr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_kr_x64.exe',
		'https://download3.navicat.com/download/navicat{captures.major}_sqlserver_th_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/products/navicat-for-sqlserver-release-note',
	},
});
