export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scottmckendry',
		repo: 'pat',
	},
	urls: [
		'https://github.com/scottmckendry/pat/releases/download/{github.rawTag}/pat_{version}_windows_amd64.zip',
	],
});
