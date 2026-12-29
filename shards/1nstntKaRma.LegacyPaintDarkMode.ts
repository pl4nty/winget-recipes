export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1nstntKaRma',
		repo: 'Legacy-Paint-Dark-Mode',
	},
	urls: [
		'https://github.com/1nstntKaRma/Legacy-Paint-Dark-Mode/releases/download/v{version}/PaintDark.exe',
	],
});
