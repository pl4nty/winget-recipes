export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'veeso',
		repo: 'termscp',
	},
	urls: [
		'https://github.com/veeso/termscp/releases/download/v{version}/termscp-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/veeso/termscp/releases/download/v{version}/termscp-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
