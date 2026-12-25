export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanPRG',
		repo: 'hirepilot-releases',
	},
	urls: [
		'https://github.com/JuanPRG/hirepilot-releases/releases/download/{github.rawTag}/HirePilot-Setup-v{version}.exe',
	],
});
