export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Recol',
		repo: 'DLSS-Updater',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/Recol/DLSS-Updater/releases/download/{github.rawTag}/DLSS.Updater.{version}.msi',
	],
});
