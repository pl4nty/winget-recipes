export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phw198',
		repo: 'OutlookGoogleCalendarSync',
	},
	urls: [
		'https://github.com/phw198/OutlookGoogleCalendarSync/releases/download/{github.rawTag}/OGCS_Setup.exe',
	],
});
