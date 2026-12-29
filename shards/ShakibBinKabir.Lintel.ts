export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shakibbinkabir',
		repo: 'lintel',
	},
	urls: [
		'https://github.com/shakibbinkabir/lintel/releases/download/v{version}/lintel-{version}-setup.exe',
	],
});
