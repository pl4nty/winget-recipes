export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RayCarrot',
		repo: 'RaymanControlPanel',
	},
	urls: [
		'https://github.com/RayCarrot/RaymanControlPanel/releases/download/{version}/RaymanControlPanel.exe',
	],
});
