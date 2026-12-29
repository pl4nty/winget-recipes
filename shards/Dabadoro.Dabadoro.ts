export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'achortex',
		repo: 'Dabadoro-Planner',
	},
	urls: [
		'https://github.com/achortex/Dabadoro-Planner/releases/download/v{version}/Dabadoro_{version}_x64-setup.exe',
		'https://github.com/achortex/Dabadoro-Planner/releases/download/v{version}/Dabadoro_{version}_x64_en-US.msi',
	],
});
