export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Thwani47',
		repo: 'uhm',
	},
	urls: [
		'https://github.com/Thwani47/uhm/releases/download/v{version}/uhm_{version}_windows_amd64.exe',
	],
});
