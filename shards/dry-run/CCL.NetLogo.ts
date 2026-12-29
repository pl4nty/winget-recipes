export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netlogo.org/downloads/windows/',
		regex: /(\d+(?:\.\d+)+)\/NetLogo-\d+(?:\.\d+)+-32\.msi/i,
	},
	urls: [
		'https://downloads.netlogo.org/{version}/NetLogo-{version}-32.msi',
		'https://downloads.netlogo.org/{version}/NetLogo-{version}-64.msi',
	],
});
