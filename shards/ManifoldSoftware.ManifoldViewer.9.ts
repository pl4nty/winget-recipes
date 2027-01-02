export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://manifold.net/viewer.shtml',
		regex: /manifold-viewer-(9(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://manifold.net/updates/manifold-viewer-{version}.exe'],
});
