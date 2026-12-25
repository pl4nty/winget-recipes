export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'KillerPDF',
	},
	urls: ['https://github.com/SteveTheKiller/KillerPDF/releases/download/v{version}/KillerPDF.exe'],
});
