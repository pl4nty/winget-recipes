export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'defendend',
		repo: 'Claude-ast-index-search',
	},
	urls: [
		'https://github.com/defendend/Claude-ast-index-search/releases/download/v{version}/ast-index-v{version}-windows-x86_64.zip',
	],
});
