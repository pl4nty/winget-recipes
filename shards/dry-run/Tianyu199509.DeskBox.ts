export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tianyu199509',
		repo: 'DeskBox',
	},
	urls: [
		'https://github.com/Tianyu199509/DeskBox/releases/download/v{version}/DeskBox_Setup_{version}_x64.exe',
		'https://github.com/Tianyu199509/DeskBox/releases/download/v{version}/DeskBox_Setup_{version}_arm64.exe',
	],
});
