export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storj',
		repo: 'storj',
	},
	urls: ['https://github.com/storj/storj/releases/download/v{version}/uplink_windows_amd64.zip'],
});
