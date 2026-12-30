export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'galacius',
		repo: 'galacius',
	},
	urls: [
		'https://github.com/galacius/galacius/releases/download/v{version}/galacius-windows-amd64.exe',
	],
});
