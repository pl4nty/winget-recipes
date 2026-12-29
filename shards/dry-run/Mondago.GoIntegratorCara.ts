export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cara.gointegrator.com/downloads/',
		regex: /(?<build>[\d._]+)\/IntegratorInstaller-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.helpcti.com/misc/{captures.build}/IntegratorInstaller-{version}.exe'],
});
