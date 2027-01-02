export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.navicat.com.cn/products/navicat-on-prem-server-release-note',
		regex: /version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download3.navicat.com/onpremsvr3-download/windows/navicatonpremserver{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.navicat.com/en/products/navicat-on-prem-server-release-note',
	},
});
