export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ainishanov',
		repo: 'meeting-note',
	},
	urls: [
		'https://github.com/ainishanov/meeting-note/releases/download/v{version}/MeetingNoteSetup-v{version}.exe',
	],
});
