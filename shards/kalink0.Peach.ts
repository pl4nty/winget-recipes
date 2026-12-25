export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kalink0',
		repo: 'peach-forensics',
	},
	urls: [
		'https://github.com/kalink0/peach-forensics/releases/download/{github.rawTag}/peach-windows-v{version}.zip',
	],
});
