export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.fileformat.info/tool/unicodeinput/unicodeinput.zip'],
	state: {
		source: 'response-header',
		url: 'https://www.fileformat.info/tool/unicodeinput/unicodeinput.zip',
		header: 'content-length',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.fileformat.info/tool/unicodeinput/todo.htm',
	},
});
