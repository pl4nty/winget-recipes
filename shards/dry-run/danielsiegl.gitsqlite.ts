export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danielsiegl',
		repo: 'gitsqlite',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		'https://github.com/danielsiegl/gitsqlite/releases/download/v{version}/gitsqlite-windows-amd64.exe',
	],
});
