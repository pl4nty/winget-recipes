export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FLABER87',
		repo: 'krupno',
	},
	urls: [
		'https://github.com/FLABER87/krupno/releases/download/v{version}/Krupno-{version}-setup-x64.exe',
	],
});
