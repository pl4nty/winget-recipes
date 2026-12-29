export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lkurcak',
		repo: 'gud',
	},
	urls: [
		'https://github.com/lkurcak/gud/releases/download/v{version}/gud-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/lkurcak/gud/releases/download/v{version}/gud-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
