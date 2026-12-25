export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AloproAgency',
		repo: 'wautochat-releases',
	},
	urls: [
		'https://github.com/AloproAgency/wautochat-releases/releases/download/v{version}/WAutoChat-Setup-{version}.exe',
	],
});
