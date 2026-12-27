export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Zeffuro',
		repo: 'zeff-boy',
	},
	urls: [
		'https://github.com/Zeffuro/zeff-boy/releases/download/v{version}/zeff-boy-v{version}-x86_64-pc-windows-msvc-setup.exe',
	],
});
