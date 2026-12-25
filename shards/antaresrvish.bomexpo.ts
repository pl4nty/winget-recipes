export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'antaresrvish',
		repo: 'bomexpo',
	},
	urls: [
		'https://github.com/antaresrvish/bomexpo/releases/download/{github.rawTag}/bomexpo_{version}_windows_amd64.zip',
	],
});
