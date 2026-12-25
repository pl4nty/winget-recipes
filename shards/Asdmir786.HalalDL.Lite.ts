export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Asdmir786',
		repo: 'HalalDL',
	},
	urls: [
		'https://github.com/Asdmir786/HalalDL/releases/download/{github.rawTag}/HalalDL-Lite-{github.rawTag}-win10%2B11-x64-setup.exe',
		'https://github.com/Asdmir786/HalalDL/releases/download/{github.rawTag}/HalalDL-Lite-{github.rawTag}-win10%2B11-x64.msi',
	],
});
