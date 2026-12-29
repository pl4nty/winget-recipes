export default {
	'Japplis.Toolbox': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/toolbox/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.japplis.com/toolbox/versions/Toolbox-{version}.exe',
			'https://www.japplis.com/toolbox/versions/Toolbox-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/toolbox/changes.txt',
		},
	}),
	'Japplis.Toolbox.Pro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/toolbox/pro/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.japplis.com/toolbox/pro/versions/ToolboxPro-{version}.exe',
			'https://www.japplis.com/toolbox/pro/versions/ToolboxPro-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/toolbox/pro/changes.txt',
		},
	}),
};
