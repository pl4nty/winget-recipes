export default {
	'Japplis.Watch': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/watch/version.txt',
			regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
		},
		urls: [
			'https://www.japplis.com/watch/versions/Watch-{version}.exe',
			'https://www.japplis.com/watch/versions/Watch-{version}.exe',
			'https://www.japplis.com/watch/Watch.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/watch/changes.txt',
		},
	}),
	'Japplis.Watch.Pro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/watch/pro/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: ['https://www.japplis.com/watch/pro/versions/WatchPro-{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/watch/pro/changes.txt',
		},
	}),
};
