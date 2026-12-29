export default {
	'Japplis.AntCommander.Personal': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.antcommander.com/personal/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.antcommander.com/personal/versions/AntCommander-{version}.exe',
			'https://www.antcommander.com/personal/versions/AntCommander-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.antcommander.com/personal/changes.txt',
		},
	}),
	'Japplis.AntCommander.Pro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.antcommander.com/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.antcommander.com/versions/AntCommanderPro-{version}.exe',
			'https://www.antcommander.com/versions/AntCommanderPro-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.antcommander.com/changes.txt',
		},
	}),
};
