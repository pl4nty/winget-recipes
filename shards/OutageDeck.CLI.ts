export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'outagedeck',
		repo: 'cli',
	},
	urls: [
		'https://github.com/outagedeck/cli/releases/download/v{version}/outagedeck_{version}_windows_amd64.zip',
		'https://github.com/outagedeck/cli/releases/download/v{version}/outagedeck_{version}_windows_arm64.zip',
	],
});
