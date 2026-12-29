export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alharethh',
		repo: 'Umbra',
	},
	urls: [
		'https://github.com/alharethh/Umbra/releases/download/v{version}/Umbra-{version}-win-x64.exe',
	],
});
