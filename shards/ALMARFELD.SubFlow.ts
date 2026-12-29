export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'SubFlow',
	},
	urls: [
		'https://github.com/AlinTibi/SubFlow/releases/download/v{version}/ALMARFELD-SubFlow-{version}-setup-win-x64.exe',
	],
});
