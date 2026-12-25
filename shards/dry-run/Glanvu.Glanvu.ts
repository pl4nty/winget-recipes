export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glanvu',
		repo: 'glanvu',
	},
	urls: [
		'https://github.com/glanvu/glanvu/releases/download/v{version}/Glanvu-{version}-windows-x86_64.zip',
	],
});
