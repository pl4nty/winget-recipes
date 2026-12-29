export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Z3Prover',
		repo: 'z3',
		method: 'api-sort',
		tagRegex: /^z3-/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Z3Prover/z3/releases/download/{github.rawTag}/z3-{version}-x64-win.zip',
		'https://github.com/Z3Prover/z3/releases/download/{github.rawTag}/z3-{version}-arm64-win.zip',
		'https://github.com/Z3Prover/z3/releases/download/{github.rawTag}/z3-{version}-x86-win.zip',
	],
});
