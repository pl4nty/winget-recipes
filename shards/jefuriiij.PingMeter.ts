export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jefuriiij',
		repo: 'ping-meter',
	},
	urls: ['https://github.com/jefuriiij/ping-meter/releases/download/{github.rawTag}/PingMeter.exe'],
});
