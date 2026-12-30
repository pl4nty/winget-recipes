export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nixie-Tech-LLC',
		repo: 'lait',
		method: 'api-latest',
		assetRegex: /^lait-x86_64-pc-windows-msvc\.zip$/,
	},
});
