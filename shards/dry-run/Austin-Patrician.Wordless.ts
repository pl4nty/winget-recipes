export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Austin-Patrician',
		repo: 'Wordless',
	},
	urls: [
		'https://github.com/Austin-Patrician/Wordless/releases/download/v{version}/Wordless-{version}-win-x64.exe',
	],
});
