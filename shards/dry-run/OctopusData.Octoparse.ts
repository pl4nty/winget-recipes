export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.octoparse.com/download',
		regex: />Version<!--\s*-->\s*<!--\s*-->(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://client-resource.octoparse.com/client/en-US/win-x64/Octoparse%20Setup%20{version}.exe',
	],
});
