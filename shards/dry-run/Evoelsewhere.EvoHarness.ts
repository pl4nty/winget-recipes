export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evoelsewhere',
		repo: 'evo-harness',
	},
	urls: [
		'https://github.com/evoelsewhere/evo-harness/releases/download/v{version}/Evo.Harness_{version}_x64-setup.exe',
	],
});
