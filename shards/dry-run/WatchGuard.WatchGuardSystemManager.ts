export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://software.watchguard.com/SoftwareDownloads?current=true&familyId=a2R6S00000535EzUAI',
		regex: /(?<version>\d+(?:_\d+)+)\/(?<build>[0-9a-f]+)\/WSM_\k<version>\.exe/i,
	},
	urls: [
		'https://cdn.watchguard.com/SoftwareCenter/Files/WSM/{version}/{captures.build}/WSM_{version}.exe',
	],
});
