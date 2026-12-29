export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kutasoftware.com/trial/ia2dl.html',
		regex: /\/trial\/win\/IA2-Trial-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://cdn.kutasoftware.com/trial/win/IA2-Trial-{version}-x64.msi',
		'https://cdn.kutasoftware.com/trial/win/IA2-Trial-{version}-ARM64.msi',
	],
});
