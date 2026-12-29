export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beaglesoftware',
		repo: 'betl',
		tagRegex: /-pre$/,
	},
	urls: [
		'https://github.com/beaglesoftware/betl/releases/download/{github.rawTag}/BeTL-{version}-Installer.exe',
	],
});
