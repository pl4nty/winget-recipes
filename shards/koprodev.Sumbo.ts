export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'koprodev',
		repo: 'Sumbo',
	},
	urls: [
		'https://github.com/koprodev/Sumbo/releases/download/{github.rawTag}/Sumbo-{version}-win-x64.msi',
	],
});
