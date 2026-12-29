export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GlacierLens',
		repo: 'Kattalog-releases',
	},
	urls: [
		'https://github.com/GlacierLens/Kattalog-releases/releases/download/v{version}/Kattalog-Setup-{version}.exe',
	],
});
