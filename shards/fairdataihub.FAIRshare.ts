export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fairdataihub',
		repo: 'FAIRshare',
	},
	urls: [
		'https://github.com/fairdataihub/FAIRshare/releases/download/{github.rawTag}/FAIRshare-Setup-{version}.exe',
	],
});
