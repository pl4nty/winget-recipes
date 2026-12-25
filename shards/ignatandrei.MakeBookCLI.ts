export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ignatandrei',
		repo: 'makeBook',
	},
	urls: [
		'https://github.com/ignatandrei/makeBook/releases/download/{github.rawTag}/MakeBookCLI.exe',
	],
});
