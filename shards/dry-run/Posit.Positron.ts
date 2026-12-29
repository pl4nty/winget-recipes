export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.posit.co/positron/releases/win/x86_64/user-releases.json',
		regex: /x86_64\/Positron-(\d+(?:\.\d+)+)-353-UserSetup-x64\.exe/i,
	},
	urls: [
		'https://cdn.posit.co/positron/releases/win/x86_64/Positron-{version}-353-UserSetup-x64.exe',
		'https://cdn.posit.co/positron/releases/win/x86_64/Positron-{version}-353-Setup-x64.exe',
		'https://cdn.posit.co/positron/releases/win/arm64/Positron-{version}-353-UserSetup-arm64.exe',
		'https://cdn.posit.co/positron/releases/win/arm64/Positron-{version}-353-Setup-arm64.exe',
	],
});
