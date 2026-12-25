export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nsc.vrm.lt/downloads.htm',
		regex: /files\/mcard-middleware-LT-amd64-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://www.nsc.vrm.lt/files/mcard-middleware-LT-amd64-{version}.msi'],
});
