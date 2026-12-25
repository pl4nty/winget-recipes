export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AntiMicroX',
		repo: 'antimicrox',
	},
	urls: [
		'https://github.com/AntiMicroX/antimicrox/releases/download/{version}/antimicrox-{version}-Windows-AMD64.exe',
	],
});
