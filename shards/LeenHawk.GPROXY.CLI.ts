export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeenHawk',
		repo: 'gproxy',
	},
	urls: [
		'https://github.com/LeenHawk/gproxy/releases/download/{github.rawTag}/gproxy-windows-x86_64.msix',
		'https://github.com/LeenHawk/gproxy/releases/download/{github.rawTag}/gproxy-windows-aarch64.msix',
	],
});
