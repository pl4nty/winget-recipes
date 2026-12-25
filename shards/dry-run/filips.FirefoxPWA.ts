export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'filips123',
		repo: 'PWAsForFirefox',
	},
	urls: [
		'https://github.com/filips123/PWAsForFirefox/releases/download/v{version}/firefoxpwa-{version}-x86.msi',
		'https://github.com/filips123/PWAsForFirefox/releases/download/v{version}/firefoxpwa-{version}-x86_64.msi',
	],
});
