export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmedthebest31',
		repo: 'sortify',
	},
	urls: [
		'https://github.com/ahmedthebest31/sortify/releases/download/{github.rawTag}/sortify_Windows_arm64.exe',
		'https://github.com/ahmedthebest31/sortify/releases/download/{github.rawTag}/sortify_Windows_x86_64.exe',
	],
});
