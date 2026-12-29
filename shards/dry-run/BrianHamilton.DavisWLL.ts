export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.weather-display.com/downloadfiles/daviswllapp.zip',
			nestedInstallerMatches: ['daviswllapp.exe'],
		},
	],
	replace: true,
});
