export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jantari',
		repo: 'rewinged',
	},
	urls: [
		'https://github.com/jantari/rewinged/releases/download/v{version}/rewinged_{version}_windows_amd64.zip',
	],
});
