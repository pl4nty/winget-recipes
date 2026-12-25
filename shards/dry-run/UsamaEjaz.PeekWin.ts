export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'usamaejaz',
		repo: 'peekwin',
	},
	urls: [
		'https://github.com/usamaejaz/peekwin/releases/download/v{version}/peekwin-v{version}-win-x64.exe',
		'https://github.com/usamaejaz/peekwin/releases/download/v{version}/peekwin-v{version}-win-arm64.exe',
	],
});
