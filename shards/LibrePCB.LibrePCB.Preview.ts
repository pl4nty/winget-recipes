export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LibrePCB',
		repo: 'LibrePCB',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://download.librepcb.org/releases/{version}/librepcb-installer-{version}-windows-x86_64.exe',
	],
});
