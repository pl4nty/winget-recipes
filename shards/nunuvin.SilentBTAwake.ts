export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nunuvin',
		repo: 'silent_bt_awake',
	},
	urls: [
		{
			url: 'https://github.com/nunuvin/silent_bt_awake/releases/download/v{version}/Release.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
