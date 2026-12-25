export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bee-san',
		repo: 'Ares',
		method: 'api-sort',
		assetRegex: /^project_ares-v[\d.]+-x86_64-pc-windows-msvc\.zip$/i,
	},
});
