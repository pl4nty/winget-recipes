export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'visd2',
		repo: 'Fasttube-desktop-application',
	},
	urls: [
		'https://github.com/visd2/Fasttube-desktop-application/releases/download/{github.rawTag}/FastTube_Setup_v{version}_x64.exe',
	],
});
