export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevinboss',
		repo: 'haus',
	},
	urls: ['https://github.com/kevinboss/haus/releases/download/v{version}/haus.exe'],
});
