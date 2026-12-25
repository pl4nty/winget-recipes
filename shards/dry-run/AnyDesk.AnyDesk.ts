export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.anydesk.com/AnyDesk.exe'],
});
