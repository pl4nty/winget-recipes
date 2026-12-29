export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.posit.co/positron/releases/win/x86_64/user-releases.json',
		regex: /"version":\s*"(?<build>(?<version>\d+(?:\.\d+)+)-\d+)"/,
	},
	urls: [
		'https://cdn.posit.co/positron/releases/win/x86_64/Positron-{captures.build}-UserSetup-x64.exe',
		'https://cdn.posit.co/positron/releases/win/x86_64/Positron-{captures.build}-Setup-x64.exe',
		'https://cdn.posit.co/positron/releases/win/arm64/Positron-{captures.build}-UserSetup-arm64.exe',
		'https://cdn.posit.co/positron/releases/win/arm64/Positron-{captures.build}-Setup-arm64.exe',
	],
});
