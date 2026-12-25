export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gifnksm',
		repo: 'foton',
	},
	urls: [
		'https://github.com/gifnksm/foton/releases/download/{github.rawTag}/foton-v{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/gifnksm/foton/releases/download/{github.rawTag}/foton-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
