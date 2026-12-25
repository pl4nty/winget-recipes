export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChaosRecipeEnhancer',
		repo: 'ChaosRecipeEnhancer',
	},
	urls: [
		{
			url: 'https://github.com/ChaosRecipeEnhancer/ChaosRecipeEnhancer/releases/download/{github.rawTag}/ChaosRecipeEnhancer-win-Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
