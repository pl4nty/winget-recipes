export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KNIGHT-AI-AV',
		repo: 'ringside',
	},
	urls: [
		'https://github.com/KNIGHT-AI-AV/ringside/releases/download/v{version}/Ringside-win-Setup.exe',
	],
});
