export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elfpie',
		repo: 'tizen-app-installer-cli',
	},
	urls: [
		'https://github.com/elfpie/tizen-app-installer-cli/releases/download/{version}/TizenAppInstallerCli-win-x64.zip',
	],
});
