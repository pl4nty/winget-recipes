export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JonathanHope',
		repo: 'armaria',
	},
	urls: [
		'https://github.com/JonathanHope/armaria/releases/download/{github.rawTag}/armaria_{version}_windows_amd64.zip',
	],
});
