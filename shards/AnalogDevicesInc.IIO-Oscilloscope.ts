export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'analogdevicesinc',
		repo: 'iio-oscilloscope',
	},
	urls: [
		'https://github.com/analogdevicesinc/iio-oscilloscope/releases/download/{github.rawTag}/adi-osc-setup.exe',
	],
});
