export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FaizanAshiq',
		repo: 'tinysnap',
	},
	urls: [
		'https://github.com/FaizanAshiq/tinysnap/releases/download/v{version}/Tinysnap-win-x64-Setup.exe',
		'https://github.com/FaizanAshiq/tinysnap/releases/download/v{version}/Tinysnap-win-arm64-Setup.exe',
	],
});
