export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huhuhuhuheh',
		repo: 'ehclipboard',
	},
	urls: [
		'https://github.com/huhuhuhuheh/ehclipboard/releases/download/v{version}/EhClipboardSetup.exe',
	],
});
