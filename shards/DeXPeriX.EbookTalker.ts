export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DeXP',
		repo: 'EbookTalker',
	},
	urls: [
		'https://github.com/DeXP/EbookTalker/releases/download/{github.rawTag}/EbookTalker-{version}-Win64-Installer.exe',
	],
});
