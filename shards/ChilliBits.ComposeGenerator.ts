export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'compose-generator',
		repo: 'compose-generator',
	},
	urls: [
		'https://github.com/compose-generator/compose-generator/releases/download/{github.rawTag}/compose-generator_x64_setup.msi',
		'https://github.com/compose-generator/compose-generator/releases/download/{github.rawTag}/compose-generator_x86_setup.msi',
	],
});
