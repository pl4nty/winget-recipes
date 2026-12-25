export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'tomlm',
		repo: 'electron-outlook',
	},
	urls: [
		'https://github.com/tomlm/electron-outlook/releases/download/{github.rawTag}/Outlook.for.Office365.{version}.msi',
	],
});
