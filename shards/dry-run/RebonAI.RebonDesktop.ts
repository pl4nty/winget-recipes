export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RebonAI',
		repo: 'Rebon-Code',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/RebonAI/Rebon-Code/releases/download/{github.rawTag}/Rebon_{version}_x64-setup.exe',
	],
});
