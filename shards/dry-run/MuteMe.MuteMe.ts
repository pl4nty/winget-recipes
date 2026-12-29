export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://muteme.com/pages/release-notes',
		regex: /;"><strong>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://muteme-releases.s3.us-east-1.amazonaws.com/releases/{version}/windows_64/MuteMe-Client-{version}%20Setup.exe',
		'https://muteme-releases.s3.us-east-1.amazonaws.com/releases/{version}/windows_64/MuteMe-Client-{version}.msi',
	],
});
