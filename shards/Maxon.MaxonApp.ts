export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.maxon.net/en/downloads',
		regex:
			/website\/windows\/maxon\/maxonapp\/releases\/(?<version>\d+(?:\.\d+)+)\/Maxon_App_[\d.]+_Windows\.exe/i,
	},
	urls: [
		'https://mx-app-blob-prod.maxon.net/mx-package-production/website/windows/maxon/maxonapp/releases/{version}/Maxon_App_{version}_Windows.exe',
	],
});
