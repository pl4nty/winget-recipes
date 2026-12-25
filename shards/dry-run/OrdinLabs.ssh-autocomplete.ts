export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ordinlabs',
		repo: 'ssh-autocomplete',
	},
	urls: [
		'https://github.com/ordinlabs/ssh-autocomplete/releases/download/v{version}/ssh-autocomplete_{version}_windows_amd64.zip',
	],
});
