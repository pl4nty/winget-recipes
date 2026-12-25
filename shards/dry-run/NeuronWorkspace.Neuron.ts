export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neuron-workspace',
		repo: 'Neuron',
	},
	urls: [
		'https://github.com/neuron-workspace/Neuron/releases/download/v{version}/Neuron-{version}-win-x64.exe',
	],
});
