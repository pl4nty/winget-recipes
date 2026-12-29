export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/manifest/latest-x64-win.yml',
		regex: /(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\/windows-x64\/Antigravity-x64\.exe/i,
	},
	urls: [
		'https://storage.googleapis.com/antigravity-public/antigravity-hub/{version}-{captures.build}/windows-x64/Antigravity-x64.exe',
		'https://storage.googleapis.com/antigravity-public/antigravity-hub/{version}-{captures.build}/windows-arm/Antigravity-arm64.exe',
	],
});
