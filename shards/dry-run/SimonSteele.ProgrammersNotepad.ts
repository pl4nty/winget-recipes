export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'simonsteele',
		repo: 'pn',
	},
	urls: [
		'https://github.com/simonsteele/pn/releases/download/v{version}/pn2421440_multilang.exe',
		'https://github.com/simonsteele/pn/releases/download/v{version}/portable-pn2421440.zip',
	],
});
