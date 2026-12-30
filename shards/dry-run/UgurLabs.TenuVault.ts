export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ugurkocde',
		repo: 'TenuVault-TUI',
	},
	urls: [
		'https://github.com/ugurkocde/TenuVault-TUI/releases/download/v{version}/tenuvault_{version}_windows_arm64.zip',
		'https://github.com/ugurkocde/TenuVault-TUI/releases/download/v{version}/tenuvault_{version}_windows_amd64.zip',
	],
});
