export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://piston.feed-the-beast.com/app/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.feed-the-beast.com/ftb-app/changes',
	},
});
