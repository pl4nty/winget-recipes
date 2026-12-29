export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quo-ai',
		repo: 'quo',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/quo-ai/quo/releases/download/{github.rawTag}/Quo-windows-x64-setup.exe',
	],
});
