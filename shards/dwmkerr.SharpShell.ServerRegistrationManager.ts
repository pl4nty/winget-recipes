export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dwmkerr',
		repo: 'sharpshell',
		tagRegex: /\.0$/,
	},
	urls: [
		'https://github.com/dwmkerr/sharpshell/releases/download/{github.rawTag}/ServerRegistrationManager.zip',
	],
});
