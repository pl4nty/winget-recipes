export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevinboss',
		repo: 'reportify',
	},
	urls: ['https://github.com/kevinboss/reportify/releases/download/v{version}/reportify.exe'],
});
