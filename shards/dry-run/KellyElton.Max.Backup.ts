export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kellyelton',
		repo: 'MaxBackup',
	},
	urls: [
		'https://github.com/kellyelton/MaxBackup/releases/download/{version}/Max.Installer.Package.msi',
	],
});
