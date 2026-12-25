export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AbiruzzamanMolla',
		repo: 'DailyPrayerTimeSoftware',
	},
	urls: [
		'https://github.com/AbiruzzamanMolla/DailyPrayerTimeSoftware/releases/download/v{version}/DailyPrayerTimer_Setup_v{version}_x64.exe',
		'https://github.com/AbiruzzamanMolla/DailyPrayerTimeSoftware/releases/download/v{version}/DailyPrayerTimer_Setup_v{version}_x86.exe',
	],
});
