export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Splawik',
		repo: 'pytigon',
	},
	urls: ['https://github.com/Splawik/pytigon/releases/download/v{version}/install_pytigon.exe'],
});
