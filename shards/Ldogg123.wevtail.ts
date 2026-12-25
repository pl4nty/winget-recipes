export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ldogg123',
		repo: 'wevtail',
	},
	urls: [
		'https://github.com/Ldogg123/wevtail/releases/download/{github.rawTag}/wevtail-{version}-x86_64.msi',
	],
});
