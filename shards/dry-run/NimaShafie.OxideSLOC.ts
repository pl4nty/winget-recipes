export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxide-sloc',
		repo: 'oxide-sloc',
	},
	urls: [
		'https://github.com/oxide-sloc/oxide-sloc/releases/download/v{version}/oxide-sloc-windows-x64.zip',
	],
});
