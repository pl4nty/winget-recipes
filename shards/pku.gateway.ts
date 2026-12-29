export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://its.pku.edu.cn/download_ipgwclient.jsp',
		regex: /\/pku_gateway_apps\/win\/dist\/PKU_Gateway_win_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://its.pku.edu.cn/pku_gateway_apps/win/dist/PKU_Gateway_win_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://its.pku.edu.cn/download_ipgwclient.jsp',
	},
});
