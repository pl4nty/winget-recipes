export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ggalvezztgc',
		repo: 'LunaDock-releases',
	},
	urls: [
		'https://github.com/ggalvezztgc/LunaDock-releases/releases/download/v{version}/LunaDock-Setup-{version}.exe',
	],
});
