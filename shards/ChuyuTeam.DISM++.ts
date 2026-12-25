export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chuyu-Team',
		repo: 'Dism-Multi-language',
		method: 'api-latest',
		assetRegex: /^Dism(?:\+|%2B){2}.*\.zip$/i,
	},
});
