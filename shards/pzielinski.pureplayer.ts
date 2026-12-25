export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piotrzielinski1994',
		repo: 'pureplayer',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/piotrzielinski1994/pureplayer/releases/download/v{version}/pureplayer_{version}_x64-setup.exe',
		'https://github.com/piotrzielinski1994/pureplayer/releases/download/v{version}/pureplayer_{version}_x64_en-US.msi',
	],
});
