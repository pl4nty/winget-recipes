export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sky32',
		repo: 'mcport',
	},
	urls: [
		'https://github.com/sky32/mcport/releases/download/v{version}/MCPort-{version}-setup-x64.exe',
		'https://github.com/sky32/mcport/releases/download/v{version}/MCPort-{version}-setup-arm64.exe',
	],
});
