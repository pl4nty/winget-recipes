export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dave-Lowndes',
		repo: 'ShellExec',
		tagRegex: /\.0$/,
	},
	urls: [
		'https://github.com/Dave-Lowndes/ShellExec/releases/download/{github.rawTag}/ShellExec.zip',
	],
	versionRemove: 'V',
});
