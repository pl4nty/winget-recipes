export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Reon-Jin',
		repo: 'JYY-Code',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/Reon-Jin/JYY-Code/releases/download/{github.rawTag}/JYYCode_{version}_x64-setup.exe',
	],
});
