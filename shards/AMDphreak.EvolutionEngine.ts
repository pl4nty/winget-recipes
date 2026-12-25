export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dev-centr',
		repo: 'equivalence-engine',
	},
	urls: [
		'https://github.com/dev-centr/equivalence-engine/releases/download/{github.rawTag}/evolution-engine-windows-latest.exe',
	],
});
