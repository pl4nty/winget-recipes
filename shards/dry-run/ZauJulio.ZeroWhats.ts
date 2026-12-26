export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZauJulio',
		repo: 'ZeroWhats',
		method: 'api-list',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/ZauJulio/ZeroWhats/releases/download/v{version}/ZeroWhats_{version}_x64_en-US.msi',
	],
});
