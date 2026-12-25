export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tapatch.com/tools.json',
		regex:
			/"id":\s*"autrix",[\s\S]*?"version":\s*"(?<version>[^"]+)"[\s\S]*?"downloadExe":\s*"(?<exe>[^"]+)"/i,
	},
	urls: ['https://tapatch.com{captures.exe}'],
	releaseNotes: {
		releaseNotesUrl: 'https://tapatch.com/tools/autrix/',
	},
});
