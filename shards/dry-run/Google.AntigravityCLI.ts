export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antigravity-cli-auto-updater-974169037036.us-central1.run.app/manifests/windows_amd64.json',
		regex: /(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\/windows-x64\/cli_windows_x64\.exe/i,
	},
	urls: [
		'https://storage.googleapis.com/antigravity-public/antigravity-cli/{version}-{captures.build}/windows-x64/cli_windows_x64.exe',
		'https://storage.googleapis.com/antigravity-public/antigravity-cli/{version}-{captures.build}/windows-arm/cli_windows_arm64.exe',
	],
});
