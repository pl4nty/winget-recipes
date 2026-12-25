export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'netbirdio',
		repo: 'netbird',
	},
	urls: [
		'https://github.com/netbirdio/netbird/releases/download/v{version}/netbird_installer_{version}_windows_amd64.msi',
		'https://github.com/netbirdio/netbird/releases/download/v{version}/netbird_installer_{version}_windows_amd64.exe',
		'https://github.com/netbirdio/netbird/releases/download/v{version}/netbird_installer_{version}_windows_arm64.msi',
		'https://github.com/netbirdio/netbird/releases/download/v{version}/netbird_installer_{version}_windows_arm64.exe',
	],
});
