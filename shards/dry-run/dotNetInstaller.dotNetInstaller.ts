export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dotnetinstaller',
		repo: 'dotnetinstaller',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/dotnetinstaller/dotnetinstaller/releases/download/{github.rawTag}/dotNetInstaller.{version}.0.msi',
	],
});
