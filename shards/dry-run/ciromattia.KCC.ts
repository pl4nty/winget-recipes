export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ciromattia',
		repo: 'kcc',
	},
	urls: ['https://github.com/ciromattia/kcc/releases/download/v{version}/KCC_{version}.exe'],
});
