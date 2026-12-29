export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'horsicq',
		repo: 'DIE-engine',
	},
	urls: [
		'https://github.com/horsicq/DIE-engine/releases/download/{version}/die_win64_{version}.zip',
		'https://github.com/horsicq/DIE-engine/releases/download/{version}/die_win32_{version}.zip',
	],
});
