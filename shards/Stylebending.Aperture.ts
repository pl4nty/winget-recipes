export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stylebending',
		repo: 'Aperture',
	},
	urls: ['https://github.com/stylebending/Aperture/releases/download/v{version}/Aperture.exe'],
});
