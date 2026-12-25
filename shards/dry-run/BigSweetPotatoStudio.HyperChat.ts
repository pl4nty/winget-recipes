export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BigSweetPotatoStudio',
		repo: 'HyperChat',
	},
	urls: [
		'https://github.com/BigSweetPotatoStudio/HyperChat/releases/download/v{version}/HyperChat-{version}-win-x64.exe',
	],
});
