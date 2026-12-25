export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'captainkillswitch',
		repo: 'downloads',
	},
	urls: [
		'https://github.com/captainkillswitch/downloads/releases/download/{github.rawTag}/captain-kill-switch-{version}-windows-x64.msi',
	],
});
