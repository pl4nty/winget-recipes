export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mixxx.org/feed.xml',
		regex: /:\s*Mixxx\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.mixxx.org/releases/{version}/mixxx-{version}-win64.msi'],
});
