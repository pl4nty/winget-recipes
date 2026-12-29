export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.centbrowser.com/',
		regex: /(\d+(?:\.\d+)+)\/centbrowser_\d+(?:\.\d+)+_x64\.exe/i,
	},
	urls: [
		'https://static.centbrowser.com/win_stable/{version}/centbrowser_{version}.exe',
		'https://static.centbrowser.com/win_stable/{version}/centbrowser_{version}_x64.exe',
	],
});
