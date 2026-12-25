export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenCppCoverage',
		repo: 'OpenCppCoverage',
		tagRegex: /^release-/,
	},
	urls: [
		'https://github.com/OpenCppCoverage/OpenCppCoverage/releases/download/{github.rawTag}/OpenCppCoverageSetup-x64-{version}.exe',
		'https://github.com/OpenCppCoverage/OpenCppCoverage/releases/download/{github.rawTag}/OpenCppCoverageSetup-x86-{version}.exe',
	],
});
