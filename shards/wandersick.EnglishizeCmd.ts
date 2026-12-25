export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wandersick',
		repo: 'englishize-cmd',
		method: 'api-latest',
		assetRegex: /^EnglishizeCmd-[\d.]+_Silent_Installer\.exe$/i,
	},
});
