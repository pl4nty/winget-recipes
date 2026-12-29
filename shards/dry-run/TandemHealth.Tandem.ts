export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tandemhealth.blob.core.windows.net/tandem-public/native/releases.win.json',
		regex: /Version":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tandemhealth.blob.core.windows.net/tandem-public/native/Tandem-win-Setup.exe'],
});
