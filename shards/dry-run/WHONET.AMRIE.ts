export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WHONET-Development',
		repo: 'AMRIE',
	},
	urls: [
		'https://github.com/WHONET-Development/AMRIE/releases/download/v{version}/AMR_Interpretation_Engine_v{version}.msi',
	],
});
