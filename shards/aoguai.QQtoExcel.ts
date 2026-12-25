export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aoguai',
		repo: 'QQtoExcel',
	},
	urls: [
		'https://github.com/aoguai/QQtoExcel/releases/download/{github.rawTag}/QQtoExcel_windows_refs.tags.{github.rawTag}.zip',
	],
});
