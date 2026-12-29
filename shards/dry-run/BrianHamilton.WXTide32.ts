export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.weather-display.com/downloadfiles/tidesetup.zip',
			nestedInstallerMatches: ['wxtide32.exe'],
		},
	],
	replace: true,
});
