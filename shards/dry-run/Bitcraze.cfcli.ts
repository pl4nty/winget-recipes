export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitcraze',
		repo: 'cfcli',
	},
	urls: [
		'https://github.com/bitcraze/cfcli/releases/download/{version}/cfcli-x86_64-pc-windows-msvc.zip',
	],
});
