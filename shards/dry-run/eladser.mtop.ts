export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eladser',
		repo: 'mtop',
	},
	urls: [
		'https://github.com/eladser/mtop/releases/download/v{version}/mtop_{version}_windows_amd64.zip',
	],
});
