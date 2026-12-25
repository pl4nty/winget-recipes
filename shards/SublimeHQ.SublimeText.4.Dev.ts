export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sublimetext.com/updates/4/dev_update_check',
		regex: /"latest_version":\s*(?<version>\d+)/i,
	},
	version: '4.0.0.{version}00',
	urls: ['https://download.sublimetext.com/sublime_text_build_{version}_x64_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sublimetext.com/dev',
	},
});
