export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://proton.me/download/drive/windows/x64/v1/version.json',
		regex: /(?<version>\d+(?:\.\d+)+)\/x64\/Proton%20Drive%20Setup%(?<build>[\d._]+)\.exe/i,
	},
	urls: [
		'https://proton.me/download/drive/windows/{version}/x64/Proton%20Drive%20Setup%{captures.build}.exe',
		'https://proton.me/download/drive/windows/{version}/arm64/Proton%20Drive%20Setup%{captures.build}.exe',
	],
});
