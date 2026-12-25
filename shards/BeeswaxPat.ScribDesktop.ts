export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beeswaxpat',
		repo: 'scrib-desktop',
	},
	urls: [
		'https://github.com/beeswaxpat/scrib-desktop/releases/download/{github.rawTag}/scrib-desktop-v{version}-windows-x64.zip',
	],
});
