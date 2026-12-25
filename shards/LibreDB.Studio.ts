export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'libredb',
		repo: 'libredb-studio',
	},
	urls: [
		'https://github.com/libredb/libredb-studio/releases/download/{github.rawTag}/libredb-studio-standalone-{version}-win32-x64.zip',
	],
});
