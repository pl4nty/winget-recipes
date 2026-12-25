export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maplemedia',
		repo: 'pulse-sms-desktop',
	},
	urls: [
		'https://github.com/maplemedia/pulse-sms-desktop/releases/download/{github.rawTag}/pulse-sms-{version}.exe',
	],
});
