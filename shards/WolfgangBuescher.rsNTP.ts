export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.qsl.net/dl4yhf/rsNTP/rsNTP.htm',
		regex: /[\s\S]*Since (\d{4}-\d{2}-\d{2})/i,
	},
	urls: [
		{
			url: 'https://www.qsl.net/dl4yhf/rsNTP/rsNTP.zip',
			nestedInstallerMatches: ['NtpClient.exe'],
		},
	],
});
