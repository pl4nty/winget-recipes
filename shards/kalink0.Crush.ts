export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kalink0',
		repo: 'crush-forensics',
	},
	urls: [
		'https://github.com/kalink0/crush-forensics/releases/download/{github.rawTag}/crush-windows-v{version}.zip',
	],
});
