export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimvais',
		repo: 'vjuu',
	},
	urls: [
		'https://github.com/kimvais/vjuu/releases/download/v{version}/vjuu-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/kimvais/vjuu/releases/download/v{version}/vjuu-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
