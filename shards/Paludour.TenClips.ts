export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.paludour.net/TenClips.html',
		regex: /href="TenClipsSetup(\d+)\.exe"/i,
	},
	version: {
		source: 'display',
	},
	urls: ['https://www.paludour.net/TenClipsSetup{version}.exe'],
});
