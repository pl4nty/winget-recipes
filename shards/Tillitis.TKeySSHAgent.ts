export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tillitis',
		repo: 'tkey-ssh-agent',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/tillitis/tkey-ssh-agent/releases/download/v{version}/tkey-ssh-agent-{packageVersion}.msi',
	],
});
