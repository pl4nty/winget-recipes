export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Everless321',
		repo: 'dYm',
	},
	urls: ['https://github.com/Everless321/dYm/releases/download/v{version}/dym-{version}-setup.exe'],
});
