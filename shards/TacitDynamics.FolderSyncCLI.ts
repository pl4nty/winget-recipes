export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tacitdynamics',
		repo: 'folderSync-cli-releases',
	},
	urls: [
		'https://github.com/tacitdynamics/folderSync-cli-releases/releases/download/v{version}/foldersync-cli_Windows_x86_64.zip',
		'https://github.com/tacitdynamics/folderSync-cli-releases/releases/download/v{version}/foldersync-cli_Windows_arm64.zip',
	],
});
