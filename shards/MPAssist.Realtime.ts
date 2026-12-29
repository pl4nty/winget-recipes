export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'enricomayor',
		repo: 'mpassist-realtime-downloads',
	},
	urls: [
		'https://github.com/enricomayor/mpassist-realtime-downloads/releases/download/v{version}/mpassist-realtime.exe',
	],
});
