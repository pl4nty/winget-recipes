export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmarBego',
		repo: 'GitTop',
	},
	urls: [
		'https://github.com/AmarBego/GitTop/releases/download/v{version}/gittop-{version}-windows-x86_64-setup.exe',
	],
});
