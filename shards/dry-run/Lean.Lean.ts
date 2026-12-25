export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leanprover',
		repo: 'lean4',
	},
	urls: [
		'https://github.com/leanprover/lean4/releases/download/v{version}/lean-{version}-windows.zip',
	],
});
