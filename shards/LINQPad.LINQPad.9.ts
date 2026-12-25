export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.linqpad.net/GetFile.aspx?LINQPad9Setup.exe'],
		regex: /\/LINQPad9Setup\.exe\?cache=(?<version>\d+\.\d+\.\d+)\.(?<build>\d+)$/i,
	},
	urls: [
		{
			url: 'https://cdn.linqpad.net/public/LINQPad9Setup.exe?cache={version}.{captures.build}',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.linqpad.net/LINQPad9.aspx',
	},
});
