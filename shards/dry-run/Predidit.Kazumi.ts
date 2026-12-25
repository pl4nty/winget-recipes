export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Predidit',
		repo: 'Kazumi',
	},
	urls: [
		'https://github.com/Predidit/Kazumi/releases/download/{version}/Kazumi_windows_{version}.msix',
	],
});
