export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SafeExamBrowser',
		repo: 'seb-win-refactoring',
		method: 'api-latest',
		assetRegex: /^SEB_[\d.]+_(?:SetupBundle\.exe|x64_Setup\.msi|x86_Setup\.msi)$/i,
	},
});
