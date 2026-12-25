export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SynrgStudio',
		repo: 'STL-Renderer',
	},
	urls: [
		'https://github.com/SynrgStudio/STL-Renderer/releases/download/v{version}/STLRenderer-Setup-{version}.msi',
	],
});
