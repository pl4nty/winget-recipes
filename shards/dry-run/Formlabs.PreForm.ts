export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://downloads.formlabs.com/PreForm/Release/LATEST.win.txt',
		regex: /(?<link>https?:[^"'\s<>]*?PreForm_win_[\d._-]+_release_releaser_[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
