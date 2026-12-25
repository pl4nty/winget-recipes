export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abyss116',
		repo: 'IndexSearch',
	},
	urls: [
		'https://github.com/Abyss116/IndexSearch/releases/download/v{version}/indexsearch-windows-x86_64.zip',
	],
});
