export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.kutasoftware.com/trial/ipcdl.html',
		regex: /\/trial\/win\/IPC-Trial-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://cdn.kutasoftware.com/trial/win/IPC-Trial-{version}-x64.msi',
		'https://cdn.kutasoftware.com/trial/win/IPC-Trial-{version}-ARM64.msi',
	],
});
