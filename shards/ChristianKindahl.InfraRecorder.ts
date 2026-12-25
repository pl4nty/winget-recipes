export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'infrarecorder',
	},
	version: '{version}.00.00',
	urls: [
		'https://sourceforge.net/projects/infrarecorder/files/InfraRecorder/{version}/ir{version|.|}.exe/download',
		'https://sourceforge.net/projects/infrarecorder/files/InfraRecorder/{version}/ir{version|.|}_x64.msi/download',
	],
});
