export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://e.seewo.com/download/fromSeewoEdu?code=PPTService',
		regex:
			/seewo-report_(?<build>[0-9a-f]+)\?attname=PPTServiceSetup_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://store-g1.seewo.com/seewo-report_{captures.build}?attname=PPTServiceSetup_{version}.exe',
	],
});
