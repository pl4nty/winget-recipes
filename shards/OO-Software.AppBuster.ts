export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oo-software.com/en/ooappbuster',
		regex: /data-update-version="(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://package.oo-software.com/winget/appbuster/{version}/ooappbuster_{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oo-software.com/en/ooappbuster/changelog',
	},
});
