export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AndresMorelos',
		repo: 'Invoncify',
	},
	urls: [
		'https://github.com/AndresMorelos/Invoncify/releases/download/{github.rawTag}/Invoncify-Setup-{version}.exe',
	],
});
