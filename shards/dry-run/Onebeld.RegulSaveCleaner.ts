export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Onebeld',
		repo: 'RegulSaveCleaner',
	},
	urls: [
		'https://github.com/Onebeld/RegulSaveCleaner/releases/download/v{version}/RegulSaveCleaner-v{version}-win.zip',
	],
});
