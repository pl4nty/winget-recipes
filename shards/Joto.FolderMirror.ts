export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'JOTOSK',
		repo: 'FolderMirror',
	},
	urls: ['https://www.joto.sk/download/foldermirror/{version}/FolderMirror_Setup.exe'],
});
