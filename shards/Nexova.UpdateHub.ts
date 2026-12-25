export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NexovaDev',
		repo: 'UpdateHub',
	},
	urls: [
		'https://github.com/NexovaDev/UpdateHub/releases/download/{github.rawTag}/UpdateHub-x64.exe',
	],
});
