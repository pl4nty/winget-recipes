export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.elgato.com/s/downloads',
		regex: /(?<build>[\d._]+)\/4KCaptureUtility_(?<version>\d+(?:\.\d+)+)_x64\.msi/i,
	},
	urls: [
		'https://edge.elgato.com/egc/windows/spotlight/{captures.build}/4KCaptureUtility_{version}_x64.msi',
	],
});
