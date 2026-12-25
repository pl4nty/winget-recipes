export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iiumschedule',
		repo: 'iium_schedule',
		tagRegex: /\+\d+$/,
	},
	version: '{version}.0',
	urls: [
		'https://github.com/iiumschedule/iium_schedule/releases/download/{github.rawTag|+|%2B}/iiumschedulesetup.exe',
	],
});
