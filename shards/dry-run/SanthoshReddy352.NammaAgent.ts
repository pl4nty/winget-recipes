export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SanthoshReddy352',
		repo: 'Namma-Agent',
	},
	urls: [
		'https://github.com/SanthoshReddy352/Namma-Agent/releases/download/v{version}/NammaAgentSetup-{version}.exe',
	],
});
