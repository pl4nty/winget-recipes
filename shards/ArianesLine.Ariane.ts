export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ariane-s-Line',
		repo: 'Ariane-Release',
	},
	urls: [
		'https://github.com/Ariane-s-Line/Ariane-Release/releases/download/{github.rawTag}/Ariane-{version}-WINDOWS-x64.msi',
	],
});
