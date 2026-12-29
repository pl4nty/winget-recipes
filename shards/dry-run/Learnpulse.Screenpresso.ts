export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.screenpresso.com/binaries/version4.xml',
		regex:
			/<latestversion version="(?<version>[\d.]+)"[^>]*? downloadurl="(?<folder>[^"]+)\/Screenpresso\.exe"/,
	},
	urls: ['{captures.folder}/Screenpresso.exe', '{captures.folder}/ScreenpressoSetup.msi'],
});
