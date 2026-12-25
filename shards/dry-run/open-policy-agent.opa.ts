export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-policy-agent',
		repo: 'opa',
	},
	urls: [
		'https://github.com/open-policy-agent/opa/releases/download/v{version}/opa_windows_amd64.exe',
	],
});
