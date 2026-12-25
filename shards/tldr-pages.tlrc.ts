export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tldr-pages',
		repo: 'tlrc',
		method: 'api-latest',
		assetRegex: /^tlrc-v[\d.]+-(?:x86_64|aarch64|i686)-pc-windows-msvc\.zip$/i,
	},
});
