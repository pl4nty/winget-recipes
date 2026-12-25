export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahadulla',
		repo: 'yoz',
	},
	urls: [
		'https://github.com/ahadulla/yoz/releases/download/{github.rawTag}/yoz-{version}-x86_64.msi',
	],
});
