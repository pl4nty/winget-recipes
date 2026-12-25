export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pyfa-org',
		repo: 'Pyfa',
	},
	urls: ['https://github.com/pyfa-org/Pyfa/releases/download/v{version}/pyfa-v{version}-win.exe'],
});
