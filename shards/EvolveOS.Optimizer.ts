export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EvolveOS-Software',
		repo: 'EvolveOS_Optimizer_V3.0',
	},
	urls: [
		'https://github.com/EvolveOS-Software/EvolveOS_Optimizer_V3.0/releases/download/{github.rawTag}/EvolveOS_Optimizer.exe',
	],
});
