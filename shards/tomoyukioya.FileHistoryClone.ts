export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tomoyukioya',
		repo: 'FileHistoryClone',
	},
	urls: [
		'https://github.com/tomoyukioya/FileHistoryClone/releases/download/v{version}/FileHistoryCloneSetup-{version}.exe',
	],
});
