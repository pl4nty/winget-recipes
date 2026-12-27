export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeenHawk',
		repo: 'gproxy',
	},
	urls: [
		'https://github.com/LeenHawk/gproxy/releases/download/{github.rawTag}/gproxy-tauri-windows-x86_64.msix',
		'https://github.com/LeenHawk/gproxy/releases/download/{github.rawTag}/gproxy-tauri-windows-aarch64.msix',
	],
});
