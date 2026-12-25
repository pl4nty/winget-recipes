export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kkamegawa',
		repo: 'lastexecrecord',
	},
	urls: [
		'https://github.com/kkamegawa/lastexecrecord/releases/download/{github.rawTag}/lastexec_{version}_arm64.zip',
		'https://github.com/kkamegawa/lastexecrecord/releases/download/{github.rawTag}/lastexec_{version}_x64.zip',
	],
});
