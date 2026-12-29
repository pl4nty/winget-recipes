export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.today.ai/apps/today/desktop/windows/release/x64/latest.yml',
		regex: /(?<version>\d+(?:\.\d+)+)\/(?<build>\d+)\/Today-\k<version>-windows-x64\.exe/i,
	},
	urls: [
		'https://releases.today.ai/apps/today/desktop/windows/release/x64/versions/{version}/{captures.build}/Today-{version}-windows-x64.exe',
		'https://releases.today.ai/apps/today/desktop/windows/release/arm64/versions/{version}/{captures.build}/Today-{version}-windows-arm64.exe',
	],
});
