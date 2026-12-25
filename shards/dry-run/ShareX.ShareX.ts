export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShareX',
		repo: 'ShareX',
	},
	urls: [
		'https://github.com/ShareX/ShareX/releases/download/v{version}/ShareX-{version}-setup-x64.exe',
	],
});
