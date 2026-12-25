export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'premake',
		repo: 'premake-core',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v?(?=5\.0\.0-beta\d+$)/,
	},
	version: '{version|.0-|-}',
	urls: [
		'https://github.com/premake/premake-core/releases/download/{github.rawTag}/premake-{version}-windows.zip',
	],
});
