export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jchable',
		repo: 'okf4net',
	},
	urls: [
		'https://github.com/jchable/okf4net/releases/download/v{version}/okf-render-{version}-win-x64.zip',
		'https://github.com/jchable/okf4net/releases/download/v{version}/okf-render-{version}-win-arm64.zip',
	],
});
