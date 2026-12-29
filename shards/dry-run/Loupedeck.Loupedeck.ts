export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://loupedeck.com/downloads',
		regex: /(?<build>[\d._]+)\/LoupedeckInstaller_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://support.loupedeck.com/hubfs/Knowledge%20Base/LD%20Software%20Downloads/{captures.build}/LoupedeckInstaller_{version}.exe',
	],
});
