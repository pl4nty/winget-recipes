export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://darichat.com/api/file/download/darichat-win-x64-setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://chat.darichat.com/#/download',
	},
});
