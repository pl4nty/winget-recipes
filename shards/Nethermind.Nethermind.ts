export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NethermindEth',
		repo: 'nethermind',
		method: 'api-latest',
		assetRegex: /-windows-(?:x64|arm64)\.zip$/i,
	},
});
