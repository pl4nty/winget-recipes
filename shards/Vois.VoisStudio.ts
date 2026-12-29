export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cdn.vois.so/releases/production/latest.json',
		path: 'version',
	},
	urls: ['https://cdn.vois.so/releases/production/v{version}/Vois_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/vois-so/vois-studio/releases/tag/v{version}',
	},
});
