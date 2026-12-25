export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zachtbeer',
		repo: 'sqldatapack',
	},
	urls: [
		'https://github.com/zachtbeer/sqldatapack/releases/download/v{version}/sqldatapack-win-x64.exe',
		'https://github.com/zachtbeer/sqldatapack/releases/download/v{version}/sqldatapack-win-arm64.exe',
	],
});
