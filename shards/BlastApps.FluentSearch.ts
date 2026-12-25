export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adirh3',
		repo: 'Fluent-Search',
	},
	urls: [
		'https://github.com/adirh3/Fluent-Search/releases/download/{github.rawTag}/Fluent-Search-x64.exe',
		'https://github.com/adirh3/Fluent-Search/releases/download/{github.rawTag}/Fluent-Search-arm64.exe',
	],
});
