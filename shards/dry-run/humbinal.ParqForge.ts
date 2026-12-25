export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'humbinal',
		repo: 'parqforge',
	},
	urls: [
		'https://github.com/humbinal/parqforge/releases/download/v{version}/ParqForge-v{version}-windows-x86_64.msi',
	],
});
