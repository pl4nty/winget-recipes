export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'boyter',
		repo: 'scc',
	},
	urls: [
		'https://github.com/boyter/scc/releases/download/{github.rawTag}/scc_Windows_arm64.zip',
		'https://github.com/boyter/scc/releases/download/{github.rawTag}/scc_Windows_i386.zip',
		'https://github.com/boyter/scc/releases/download/{github.rawTag}/scc_Windows_x86_64.zip',
	],
});
