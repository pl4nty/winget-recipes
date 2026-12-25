export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nheko-Reborn',
		repo: 'nheko',
	},
	urls: [
		'https://github.com/Nheko-Reborn/nheko/releases/download/{github.rawTag}/nheko-{github.rawTag}.msix',
	],
});
