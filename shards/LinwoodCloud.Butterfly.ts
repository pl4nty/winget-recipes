export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LinwoodDev',
		repo: 'Butterfly',
	},
	urls: [
		'https://github.com/LinwoodDev/Butterfly/releases/download/{github.rawTag}/linwood-butterfly-windows-setup-x86_64.exe',
		'https://github.com/LinwoodDev/Butterfly/releases/download/{github.rawTag}/linwood-butterfly-windows-setup-arm64.exe',
	],
});
