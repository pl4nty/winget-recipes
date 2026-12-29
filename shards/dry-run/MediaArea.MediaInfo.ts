export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mediaarea.net/en/MediaInfo/Download/Windows',
		regex: /MediaInfo_CLI_(\d+(?:\.\d+)+)_Windows_i386\.zip/i,
	},
	urls: [
		'https://mediaarea.net/download/binary/mediainfo/{version}/MediaInfo_CLI_{version}_Windows_i386.zip',
		'https://mediaarea.net/download/binary/mediainfo/{version}/MediaInfo_CLI_{version}_Windows_x64.zip',
		'https://mediaarea.net/download/binary/mediainfo/{version}/MediaInfo_CLI_{version}_Windows_ARM64.zip',
	],
});
