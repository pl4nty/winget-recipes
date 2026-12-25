export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gifnksm',
		repo: 'souko',
	},
	urls: [
		'https://github.com/gifnksm/souko/releases/download/{github.rawTag}/souko-v{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/gifnksm/souko/releases/download/{github.rawTag}/souko-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
