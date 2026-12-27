export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'raspberrypi',
		repo: 'rpi-imager',
	},
	urls: [
		{
			url: 'https://github.com/raspberrypi/rpi-imager/releases/download/v{version}/imager_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
