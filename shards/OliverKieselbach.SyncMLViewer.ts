export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okieselbach',
		repo: 'SyncMLViewer',
	},
	urls: [
		'https://github.com/okieselbach/SyncMLViewer/releases/download/{github.rawTag}/SyncMLViewer-v{version|.|}.zip',
	],
});
