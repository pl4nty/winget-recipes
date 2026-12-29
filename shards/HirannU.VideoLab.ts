export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HirannU-OVO',
		repo: 'video-lab',
	},
	urls: [
		'https://github.com/HirannU-OVO/video-lab/releases/download/v{version}/Video-Lab-{version}-x64-Setup.exe',
	],
});
