export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevinboss',
		repo: 'port',
	},
	urls: ['https://github.com/kevinboss/port/releases/download/v{version}/port.exe'],
});
