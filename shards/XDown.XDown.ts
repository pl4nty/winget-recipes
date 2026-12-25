export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://xdown.org/',
		regex: /https:\/\/dl\.xdown\.org\/windows\/i386\/xdown-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://dl.xdown.org/windows/i386/xdown-{version}.zip'],
});
