export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sirpatch',
		repo: 'AIOForge',
	},
	urls: [
		'https://github.com/sirpatch/AIOForge/releases/download/{github.rawTag}/AIOF_V{version}.zip',
	],
});
