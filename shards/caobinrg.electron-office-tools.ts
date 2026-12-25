export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caobinrg',
		repo: 'electron-office-tools',
	},
	urls: [
		'https://github.com/caobinrg/electron-office-tools/releases/download/{github.rawTag}/office.Setup.{version}.exe',
	],
});
