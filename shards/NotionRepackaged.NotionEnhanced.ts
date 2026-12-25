export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notion-enhancer',
		repo: 'notion-repackaged',
	},
	urls: [
		'https://github.com/notion-enhancer/notion-repackaged/releases/download/{github.rawTag}/Notion-Enhanced-Setup-{version}.exe',
	],
});
