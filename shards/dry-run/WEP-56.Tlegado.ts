export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WEP-56',
		repo: 'Tlegado',
	},
	urls: ['https://github.com/WEP-56/Tlegado/releases/download/v{version}/tlegado-win32-x64.exe'],
});
