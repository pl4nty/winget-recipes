export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanjoFuchs',
		repo: 'ccburn',
	},
	urls: [
		'https://github.com/JuanjoFuchs/ccburn/releases/download/{github.rawTag}/ccburn-{version}-windows-x64.exe',
	],
});
