export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kutasoftware.com/trial/ipadl.html',
		regex: /\/trial\/win\/IPA-Trial-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://cdn.kutasoftware.com/trial/win/IPA-Trial-{version}-x64.msi',
		'https://cdn.kutasoftware.com/trial/win/IPA-Trial-{version}-ARM64.msi',
	],
});
