export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michaelnoergaard',
		repo: 'USB-Groove',
	},
	urls: [
		'https://github.com/michaelnoergaard/USB-Groove/releases/download/{github.rawTag}/USBGroove.exe',
		{
			url: 'https://github.com/michaelnoergaard/USB-Groove/releases/download/{github.rawTag}/USBGroove_Setup_{github.rawTag}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
