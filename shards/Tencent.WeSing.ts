export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	pageMatch: {
		url: 'https://kg.qq.com/gtimg/music/common/upload/kgpcconfig/1168.js',
		regex:
			/(?<url>https?:\/\/dldir\.y\.qq\.com\/music\/KSongPC\/WeSing_V1_WIN_KG_(?<version>\d+\.\d+\.\d+)_\w+\.exe)/i,
	},
	urls: ['{captures.url}'],
});
