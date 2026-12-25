export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cpvalente',
		repo: 'ontime',
	},
	urls: ['https://github.com/cpvalente/ontime/releases/download/v{version}/ontime-win64.exe'],
});
