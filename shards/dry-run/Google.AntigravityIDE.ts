export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/api/update/win32-x64-user/stable/latest',
		regex: /(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\/windows-x64\/Antigravity IDE\.exe/i,
	},
	urls: [
		'https://edgedl.me.gvt1.com/edgedl/release2/j0qc3/antigravity/stable/{version}-{captures.build}/windows-x64/Antigravity%20IDE.exe',
		'https://edgedl.me.gvt1.com/edgedl/release2/j0qc3/antigravity/stable/{version}-{captures.build}/windows-arm64/Antigravity%20IDE.exe',
	],
});
