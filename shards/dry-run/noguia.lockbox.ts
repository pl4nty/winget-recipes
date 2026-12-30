export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bleriotnoguia',
		repo: 'lockbox-local',
	},
	urls: [
		'https://github.com/bleriotnoguia/lockbox-local/releases/download/{github.rawTag}/Lockbox.Local_{version}_x64_en-US.msi',
	],
});
