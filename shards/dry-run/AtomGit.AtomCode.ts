export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.atomgit.com/api/v5/repos/atomgit_atomcode/atomcode/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://atomgit.com/atomgit_atomcode/atomcode/releases/download/v{version}/atomcode-v{version}-windows-x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://atomgit.com/atomgit_atomcode/atomcode/releases/v{version}',
	},
});
