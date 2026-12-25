export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Octonove',
		repo: 'cajapdf',
	},
	urls: ['https://github.com/Octonove/cajapdf/releases/download/v{version}/CajaPDF-Setup.exe'],
});
