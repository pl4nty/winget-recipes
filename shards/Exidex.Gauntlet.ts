export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'project-gauntlet',
		repo: 'gauntlet',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/project-gauntlet/gauntlet/releases/download/v{version}/gauntlet-x86_64-windows.msi',
	],
});
