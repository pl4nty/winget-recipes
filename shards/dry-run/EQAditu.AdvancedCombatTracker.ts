export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EQAditu',
		repo: 'AdvancedCombatTracker',
	},
	urls: [
		'https://github.com/EQAditu/AdvancedCombatTracker/releases/download/{version}/ACTv3.zip',
		'https://github.com/EQAditu/AdvancedCombatTracker/releases/download/{version}/ACTv3-Setup.exe',
	],
});
