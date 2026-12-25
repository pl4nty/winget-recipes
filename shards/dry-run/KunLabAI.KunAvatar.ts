export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KunLabAI',
		repo: 'KunAvatar',
	},
	urls: [
		'https://github.com/KunLabAI/KunAvatar/releases/download/v{version}/KunAvatar_Setup_{version}.exe',
	],
});
