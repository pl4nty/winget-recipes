export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tunepack',
		repo: 'tunepack-desktop',
	},
	urls: [
		'https://github.com/tunepack/tunepack-desktop/releases/download/{github.rawTag}/tunepack-desktop-setup-{version}.exe',
	],
});
