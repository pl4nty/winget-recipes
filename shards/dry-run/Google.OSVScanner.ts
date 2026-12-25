export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'google',
		repo: 'osv-scanner',
	},
	urls: [
		'https://github.com/google/osv-scanner/releases/download/v{version}/osv-scanner_windows_amd64.exe',
		'https://github.com/google/osv-scanner/releases/download/v{version}/osv-scanner_windows_arm64.exe',
	],
});
