export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dividebysandwich',
		repo: 'sparkplayer',
	},
	urls: [
		'https://github.com/dividebysandwich/sparkplayer/releases/download/v{version}/sparkplayer-native-{version}-x86_64.msi',
	],
});
