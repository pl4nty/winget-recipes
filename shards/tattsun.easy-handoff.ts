export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tattsun',
		repo: 'easy-handoff',
	},
	urls: [
		'https://github.com/tattsun/easy-handoff/releases/download/v{version}/easy-handoff-setup-{version}.exe',
	],
});
