export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'v12eap',
		repo: 'pulsorb-releases',
	},
	urls: [
		'https://github.com/v12eap/pulsorb-releases/releases/download/v{version}/Pulsorb-Setup.exe',
	],
});
