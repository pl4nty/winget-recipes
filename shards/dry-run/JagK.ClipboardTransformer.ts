export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jag-k',
		repo: 'clipboard-transformer',
	},
	urls: [
		'https://github.com/jag-k/clipboard-transformer/releases/download/{github.rawTag}/clipboard-transformer-{version}-x86_64.msi',
	],
});
