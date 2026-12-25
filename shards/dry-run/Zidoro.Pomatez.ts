export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zidoro',
		repo: 'pomatez',
	},
	urls: [
		'https://github.com/zidoro/pomatez/releases/download/v{version}/Pomatez-v{version}-win-ia32-setup.exe',
		'https://github.com/zidoro/pomatez/releases/download/v{version}/Pomatez-v{version}-win-x64-setup.exe',
		'https://github.com/zidoro/pomatez/releases/download/v{version}/Pomatez-v{version}-win-arm64-setup.exe',
	],
});
