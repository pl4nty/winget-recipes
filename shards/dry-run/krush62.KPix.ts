export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'krush62',
		repo: 'KPix',
	},
	urls: [
		'https://github.com/krush62/KPix/releases/download/{github.rawTag}/KPix-windows-installer-v{version}.exe',
	],
});
