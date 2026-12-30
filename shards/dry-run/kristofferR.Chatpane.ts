export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kristofferR',
		repo: 'Chatpane',
	},
	urls: [
		'https://github.com/kristofferR/Chatpane/releases/download/v{version}/Chatpane_{version}_win_x64_setup.exe',
		'https://github.com/kristofferR/Chatpane/releases/download/v{version}/Chatpane_{version}_win_arm_setup.exe',
	],
});
