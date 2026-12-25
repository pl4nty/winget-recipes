export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ibmruntimes',
		repo: 'semeru8-binaries',
		tagRegex: /^jdk-/,
	},
	urls: [
		'https://github.com/ibmruntimes/semeru8-binaries/releases/download/{github.rawTag}/ibm-semeru-open-jdk_x86-32_windows_{version}.msi',
		'https://github.com/ibmruntimes/semeru8-binaries/releases/download/{github.rawTag}/ibm-semeru-open-jdk_x64_windows_{version}.msi',
	],
});
