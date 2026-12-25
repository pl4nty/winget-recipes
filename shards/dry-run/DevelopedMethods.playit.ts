export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'playit-cloud',
		repo: 'playit-agent',
	},
	urls: [
		'https://github.com/playit-cloud/playit-agent/releases/download/v{version}/playit-gui-windows-x86-signed.exe',
		'https://github.com/playit-cloud/playit-agent/releases/download/v{version}/playit-gui-windows-x86_64-signed.exe',
		'https://github.com/playit-cloud/playit-agent/releases/download/v{version}/playit-windows-x86-signed.msi',
		'https://github.com/playit-cloud/playit-agent/releases/download/v{version}/playit-windows-x86_64-signed.msi',
	],
});
