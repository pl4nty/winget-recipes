export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BornToBeRoot',
		repo: 'NETworkManager',
	},
	urls: [
		'https://github.com/BornToBeRoot/NETworkManager/releases/download/{version}/NETworkManager_{version}_Setup_win-x64.msi',
		'https://github.com/BornToBeRoot/NETworkManager/releases/download/{version}/NETworkManager_{version}_Setup_win-arm64.msi',
	],
});
