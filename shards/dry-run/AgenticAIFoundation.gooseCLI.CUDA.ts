export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aaif-goose',
		repo: 'goose',
	},
	urls: [
		'https://github.com/aaif-goose/goose/releases/download/v{version}/goose-x86_64-pc-windows-msvc-cuda.zip',
	],
});
