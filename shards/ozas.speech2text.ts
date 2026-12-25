export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ozashub',
		repo: 'speech2text',
	},
	urls: [
		'https://github.com/ozashub/speech2text/releases/download/{github.rawTag}/speech2text_{version}_x64-setup.exe',
	],
});
