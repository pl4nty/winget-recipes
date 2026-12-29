export default defineShard({
	strategy: 'github-release',
	version: ({ version }) =>
		version
			.replace(/^jdk-/, '')
			.replace(/_openj9.*$/, '')
			.replace('+', '.'),
	github: {
		owner: 'ibmruntimes',
		repo: 'semeru18-binaries',
		method: 'api-latest',
		assetRegex: /^ibm-semeru-open-jdk_x64_windows_.+\.msi$/i,
	},
});
