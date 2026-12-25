export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'capture2text',
		file: 'Capture2Text_v{version}_32bit.zip',
	},
	urls: [
		'https://sourceforge.net/projects/capture2text/files/Capture2Text/Capture2Text_v{version}/Capture2Text_v{version}_32bit.zip/download',
		'https://sourceforge.net/projects/capture2text/files/Capture2Text/Capture2Text_v{version}/Capture2Text_v{version}_64bit.zip/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/capture2text/files/readme.txt/download',
	},
});
