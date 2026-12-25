export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Metacreation-Lab',
		repo: 'autolume',
	},
	urls: [
		'https://github.com/Metacreation-Lab/autolume/releases/download/v{version}/autolume-{version}-windows-amd64-setup.exe',
	],
});
