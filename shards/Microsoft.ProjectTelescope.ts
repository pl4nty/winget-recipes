export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'project-telescope',
	},
	urls: [
		'https://github.com/microsoft/project-telescope/releases/download/v{version}/telescope-x64.msi',
		'https://github.com/microsoft/project-telescope/releases/download/v{version}/telescope-arm64.msi',
	],
});
