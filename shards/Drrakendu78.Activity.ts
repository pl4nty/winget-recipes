export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drrakendu78',
		repo: 'Activity',
	},
	urls: [
		'https://github.com/drrakendu78/Activity/releases/download/{github.rawTag}/Activity_{version}_x64-setup.exe',
		'https://github.com/drrakendu78/Activity/releases/download/{github.rawTag}/Activity_{version}_x64_en-US.msi',
	],
});
