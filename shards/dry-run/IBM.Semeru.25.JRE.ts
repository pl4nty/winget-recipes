export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ibmruntimes',
		repo: 'semeru25-binaries',
		tagRegex: /^jdk-/,
	},
	urls: [
		'https://github.com/ibmruntimes/semeru25-binaries/releases/download/{github.rawTag}/ibm-semeru-open-jre_x64_windows_{version}.msi',
	],
});
