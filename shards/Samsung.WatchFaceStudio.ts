export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developer.samsung.com/watch-face-studio/download.html',
		regex:
			/Watch Face Studio for Win (?<version>\d+(?:\.\d+)+)[^<]*<\/span>[\s\S]*?href="\/WatchFaceStudio\/file\/(?<id>[0-9a-f-]+)"/i,
	},
	urls: [
		{
			url: 'https://developer.samsung.com/WatchFaceStudio/file/{captures.id}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://developer.samsung.com/watch-face-studio/release-note.html',
	},
});
