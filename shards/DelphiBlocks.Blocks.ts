export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'delphi-blocks',
		repo: 'blocks',
	},
	urls: [
		'https://github.com/delphi-blocks/blocks/releases/download/{github.rawTag}/blocks-{version}-setup.exe',
	],
});
