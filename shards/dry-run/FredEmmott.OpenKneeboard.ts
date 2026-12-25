export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenKneeboard',
		repo: 'OpenKneeboard',
	},
	urls: [
		'https://github.com/OpenKneeboard/OpenKneeboard/releases/download/v{version}/OpenKneeboard-v{version}.msi',
	],
});
