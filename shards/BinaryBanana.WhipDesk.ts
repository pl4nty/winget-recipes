export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BinaryBananaLLC',
		repo: 'WhipDesk',
	},
	urls: [
		'https://github.com/BinaryBananaLLC/WhipDesk/releases/download/{github.rawTag}/whipdesk-{version}-windows-x64.zip',
		'https://github.com/BinaryBananaLLC/WhipDesk/releases/download/{github.rawTag}/whipdesk-{version}-windows-x64-setup.exe',
	],
});
