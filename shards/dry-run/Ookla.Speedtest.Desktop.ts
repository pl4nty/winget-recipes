export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://install.speedtest.net/app/windows/latest/speedtestbyookla_x64.msi'],
});
