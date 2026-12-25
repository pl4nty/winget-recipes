export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chrdavis',
		repo: 'SmartRename',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/chrdavis/SmartRename/releases/download/{github.rawTag}/SmartRenameInstaller32.msi',
		'https://github.com/chrdavis/SmartRename/releases/download/{github.rawTag}/SmartRenameInstaller64.msi',
	],
});
