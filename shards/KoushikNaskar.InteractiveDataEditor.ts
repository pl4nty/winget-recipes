export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Koushikphy',
		repo: 'Interactive_Data_Editor',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/Koushikphy/Interactive_Data_Editor/releases/download/{github.rawTag}/interactive-data-editor_{github.tag}_x64.msi',
	],
});
