export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/cleanflash%2Finstaller/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: ['https://cdn.cleanflash.org/CleanFlash_{version}_Installer.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/cleanflash/installer/-/releases/{version}',
	},
});
