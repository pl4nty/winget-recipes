export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'robomirror',
		file: 'RoboMirror%20{version}%20Setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/robomirror/files/RoboMirror/RoboMirror%20{version}%20Setup.exe/download',
	],
});
