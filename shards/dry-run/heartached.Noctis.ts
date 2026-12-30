export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heartached',
		repo: 'Noctis',
	},
	urls: ['https://github.com/heartached/Noctis/releases/download/v{version}/Noctis-v{version}-Setup.exe'],
});
