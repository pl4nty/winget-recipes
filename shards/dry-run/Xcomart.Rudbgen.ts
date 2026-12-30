export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xcomart',
		repo: 'rudbgen',
	},
	urls: [
		'https://github.com/xcomart/rudbgen/releases/download/v{version}/rudbgen-v{version}-x86_64-pc-windows-msvc-setup.exe',
		'https://github.com/xcomart/rudbgen/releases/download/v{version}/rudbgen-v{version}-aarch64-pc-windows-msvc-setup.exe',
	],
});
