export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nervosys',
		repo: 'nvtop',
	},
	urls: [
		'https://github.com/nervosys/nvtop/releases/download/{github.rawTag}/nvtop-{version}-x64.msi',
	],
});
