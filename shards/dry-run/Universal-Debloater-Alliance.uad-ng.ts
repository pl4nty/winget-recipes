export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Universal-Debloater-Alliance',
		repo: 'universal-android-debloater-next-generation',
	},
	urls: [
		'https://github.com/Universal-Debloater-Alliance/universal-android-debloater-next-generation/releases/download/v{version}/uad-ng-windows.exe',
	],
});
