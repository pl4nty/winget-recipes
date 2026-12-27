export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fstubner',
		repo: 'netscli',
	},
	urls: [
		'https://github.com/fstubner/netscli/releases/download/{github.rawTag}/netscli-windows-x86_64.exe',
	],
});
