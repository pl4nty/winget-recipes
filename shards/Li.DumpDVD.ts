export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.silica.codes/api/v1/repos/Li/DumpDVD/releases/latest',
		path: 'tag_name',
	},
	version: {
		source: 'file',
	},
	urls: ['https://git.silica.codes/Li/DumpDVD/releases/download/{data.tag_name}/DumpDVD.exe'],
	releaseNotes: {
		releaseNotesUrl: '{data.html_url}',
	},
});
