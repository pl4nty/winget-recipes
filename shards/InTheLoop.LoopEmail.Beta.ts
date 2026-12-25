export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '4thOffice',
		repo: 'loopinupdater',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/4thOffice/loopinupdater/releases/download/{github.rawTag}/Loop-Email-Setup-{version}.exe',
	],
});
