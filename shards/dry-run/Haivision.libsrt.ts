export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Haivision',
		repo: 'srt',
	},
	urls: [
		'https://github.com/Haivision/srt/releases/download/v{version}/libsrt-{version}-win-installer.zip',
	],
});
