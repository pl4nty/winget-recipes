export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyhzsznb',
		repo: 'daily-plan',
	},
	urls: [
		'https://github.com/cyhzsznb/daily-plan/releases/download/{github.rawTag}/DailyPlan-Setup-{version}.exe',
	],
});
