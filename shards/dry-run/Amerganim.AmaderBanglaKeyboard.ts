export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amerganim',
		repo: 'WindowsBanglaKeyboard',
	},
	urls: [
		'https://github.com/amerganim/WindowsBanglaKeyboard/releases/download/{github.rawTag}/AmaderBanglaKeyboard-Setup-{version}.exe',
	],
});
