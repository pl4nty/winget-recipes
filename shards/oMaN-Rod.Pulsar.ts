export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oMaN-Rod',
		repo: 'Pulsar',
	},
	urls: [
		'https://github.com/oMaN-Rod/Pulsar/releases/download/v{version}/pulsar-{version}-setup.exe',
	],
});
