export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://wordpress.venturi.de/?feed=atom&s=HideVolumeOSD',
		regex: /deVolumeOSD\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['http://www.venturi.de/WordPressDL/HideVolumeOSD-{version}.exe'],
});
