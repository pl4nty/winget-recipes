export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fettle-page',
		repo: 'idiff',
	},
	urls: [
		'https://github.com/fettle-page/idiff/releases/download/v{version}/idiff-{version}-x64.zip',
		'https://github.com/fettle-page/idiff/releases/download/v{version}/idiff-{version}-arm64.zip',
	],
});
