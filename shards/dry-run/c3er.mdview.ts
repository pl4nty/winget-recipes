export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'c3er',
		repo: 'mdview',
	},
	urls: [
		'https://github.com/c3er/mdview/releases/download/v{version}/mdview-{version}-x64.exe',
		'https://github.com/c3er/mdview/releases/download/v{version}/mdview-{version}-x64.msi',
	],
});
