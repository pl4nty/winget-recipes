export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sirpatch',
		repo: 'AIOForge',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/sirpatch/AIOForge/releases/download/{github.rawTag}/AIOF_V{version}.zip',
	],
});
