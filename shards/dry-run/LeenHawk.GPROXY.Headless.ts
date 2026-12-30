export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeenHawk',
		repo: 'gproxy',
	},
	urls: [
		'https://github.com/LeenHawk/gproxy/releases/download/v{version}/gproxy-headless-windows-x86_64.msix',
		'https://github.com/LeenHawk/gproxy/releases/download/v{version}/gproxy-headless-windows-aarch64.msix',
	],
});
