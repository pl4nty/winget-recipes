export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://utyautoupdate.synology.com/getUpdate/NoteStationClient?os=windows&bits=64',
		path: 'version',
	},
	urls: [
		'https://global.download.synology.com/download/Utility/NoteStationClient/{version}/Windows/i686/synology-note-station-client-{version}-win-x86-Setup.exe',
		'https://global.download.synology.com/download/Utility/NoteStationClient/{version}/Windows/x86_64/synology-note-station-client-{version}-win-x64-Setup.exe',
	],
});
