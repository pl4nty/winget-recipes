export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'midry3',
		repo: 'hato',
	},
	urls: ['https://github.com/midry3/hato/releases/download/{github.rawTag}/hato_windows_amd64.zip'],
});
