export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Feridoun',
		repo: 'MeetingRecorder',
	},
	urls: [
		'https://github.com/Feridoun/MeetingRecorder/releases/download/{github.rawTag}/MeetingRecorder-Setup-{version}.exe',
	],
});
