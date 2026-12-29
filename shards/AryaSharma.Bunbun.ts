export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iaryasharma',
		repo: 'Bunbun',
	},
	urls: [
		'https://github.com/iaryasharma/Bunbun/releases/download/v{version}/Bunbun-{version}-setup.exe',
	],
});
