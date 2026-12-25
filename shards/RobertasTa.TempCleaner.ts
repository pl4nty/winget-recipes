export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RobertasTa',
		repo: 'temp-cleaner',
	},
	urls: ['https://github.com/RobertasTa/temp-cleaner/releases/download/v{version}/TempCleaner.exe'],
});
