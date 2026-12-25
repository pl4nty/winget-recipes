export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'genotrance',
		repo: 'px',
	},
	urls: [
		'https://github.com/genotrance/px/releases/download/v{version}/px-v{version}-windows-amd64.zip',
	],
});
