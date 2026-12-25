export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fortitude-Group',
		repo: 'OmnisRouter',
	},
	urls: [
		'https://github.com/Fortitude-Group/OmnisRouter/releases/download/{github.rawTag}/OmnisRouter-{version}-win-x64.msi',
	],
});
