export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fetacore',
		repo: 'Infinitex',
	},
	urls: [
		'https://github.com/fetacore/Infinitex/releases/download/{github.rawTag}/InfiniTex-Setup-{version}.exe',
	],
});
