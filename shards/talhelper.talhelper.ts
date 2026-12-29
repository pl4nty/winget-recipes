export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'budimanjojo',
		repo: 'talhelper',
	},
	urls: [
		'https://github.com/budimanjojo/talhelper/releases/download/v{version}/talhelper_windows_arm64.zip',
		'https://github.com/budimanjojo/talhelper/releases/download/v{version}/talhelper_windows_amd64.zip',
	],
});
