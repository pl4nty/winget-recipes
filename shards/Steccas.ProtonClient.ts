export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'steccas',
		repo: 'ProtonClient',
	},
	urls: [
		'https://github.com/steccas/ProtonClient/releases/download/{github.rawTag}/ProtonClientSetup.msi',
	],
});
