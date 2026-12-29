export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/MediaArea/MediaInfo/master/History_GUI.txt',
		regex: /Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://mediaarea.net/download/binary/mediainfo-gui/{version}/MediaInfo_GUI_{version}_Windows.exe',
		'https://mediaarea.net/download/binary/mediainfo-gui/{version}/MediaInfo_GUI_{version}_Windows_ARM64.exe',
	],
});
