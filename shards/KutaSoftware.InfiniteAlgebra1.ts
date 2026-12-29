export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kutasoftware.com/trial/ia1dl.html',
		regex: /\/trial\/win\/IA1-Trial-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://cdn.kutasoftware.com/trial/win/IA1-Trial-{version}-x64.msi',
		'https://cdn.kutasoftware.com/trial/win/IA1-Trial-{version}-ARM64.msi',
	],
});
