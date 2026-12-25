export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saxobroko',
		repo: 'Saxo_Brokoapp',
	},
	urls: ['https://github.com/saxobroko/Saxo_Brokoapp/releases/download/{github.rawTag}/setup.exe'],
});
