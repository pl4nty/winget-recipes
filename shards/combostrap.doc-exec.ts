export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'combostrap',
		repo: 'doc-exec',
	},
	urls: [
		'https://github.com/combostrap/doc-exec/releases/download/{github.rawTag}/combostrap-doc-exec-{version}-jre-x64.msi',
	],
});
