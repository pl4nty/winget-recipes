export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ancilla-Company',
		repo: 'Subconscious',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
