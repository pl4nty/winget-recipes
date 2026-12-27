export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-monitor-release-note',
		regex: /Navicat Monitor version (?<version>(?<major>\d+)(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://download3.navicat.com/monitor{captures.major}-download/windows/navicatmonitor{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/products/navicat-monitor-release-note',
	},
});
