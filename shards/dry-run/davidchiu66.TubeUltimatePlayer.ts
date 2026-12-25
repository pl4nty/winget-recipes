export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'davidchiu66',
		repo: 'Tube_Ultimate_Player',
	},
	urls: [
		'https://github.com/davidchiu66/Tube_Ultimate_Player/releases/download/v{version}/Tube_Ultimate_Player_setup_v{version}_win_x86_64.exe',
		'https://github.com/davidchiu66/Tube_Ultimate_Player/releases/download/v{version}/Tube_Ultimate_Player_setup_v{version}_win_arm64.exe',
	],
});
