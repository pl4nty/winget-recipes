export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Citadel5-JP',
		repo: 'GS-Calc',
	},
	urls: [
		'https://github.com/Citadel5-JP/GS-Calc/releases/download/{github.rawTag}/gscalc24.3_x64.exe',
	],
});
