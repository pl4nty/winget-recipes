export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RagnarSir',
		repo: 'ragsnip',
	},
	urls: [
		'https://github.com/RagnarSir/ragsnip/releases/download/v{version}/RagSnip-Setup-{version}.exe',
	],
});
