export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TMHSDigital',
		repo: 'autoclicker',
	},
	urls: [
		'https://github.com/TMHSDigital/autoclicker/releases/download/v{version}/WindowsAutoclicker.exe',
	],
});
