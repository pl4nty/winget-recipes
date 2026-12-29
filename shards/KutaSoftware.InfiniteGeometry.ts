export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kutasoftware.com/trial/igedl.html',
		regex: /\/trial\/win\/IGE-Trial-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://cdn.kutasoftware.com/trial/win/IGE-Trial-{version}-x64.msi',
		'https://cdn.kutasoftware.com/trial/win/IGE-Trial-{version}-ARM64.msi',
	],
});
