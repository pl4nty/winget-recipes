export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-github'],
		regex: /\/releases\/tag\/(\d+(?:\.\d+)+)$/i,
	},
	urls: [
		'https://github.com/GyanD/codexffmpeg/releases/download/{version}/ffmpeg-{version}-essentials_build.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/GyanD/codexffmpeg/releases/tag/{version}',
	},
});
