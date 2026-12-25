export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '4thOffice',
		repo: 'loopinupdater',
	},
	urls: [
		'https://github.com/4thOffice/loopinupdater/releases/download/v{version}/Loop-Email-Setup-{version}.exe',
	],
});
