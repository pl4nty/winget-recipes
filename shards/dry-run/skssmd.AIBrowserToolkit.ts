export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skssmd',
		repo: 'Ai-Browser-Toolkit',
	},
	urls: [
		'https://github.com/skssmd/Ai-Browser-Toolkit/releases/download/v{version}/aibrowsertoolkit-{version}-windows-x86_64-setup.exe',
	],
});
