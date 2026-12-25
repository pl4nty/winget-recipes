export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimmknight',
		repo: 'remoteapptool',
	},
	urls: [
		'https://github.com/kimmknight/remoteapptool/releases/download/{github.rawTag}/RemoteApp.Tool.{version|.|}.msi',
	],
});
