export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'dmidiplayer',
		file: 'dmidiplayer-v{version}-Windows-x64.exe',
	},
	urls: [
		'https://sourceforge.net/projects/dmidiplayer/files/v{version}/dmidiplayer-v{version}-Windows-x64.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/dmidiplayer/files/v{version}/',
	},
});
