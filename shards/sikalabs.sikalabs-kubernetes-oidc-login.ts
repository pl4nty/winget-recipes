export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sikalabs',
		repo: 'sikalabs-kubernetes-oidc-login',
	},
	urls: [
		'https://github.com/sikalabs/sikalabs-kubernetes-oidc-login/releases/download/v{version}/sikalabs-kubernetes-oidc-login.exe',
	],
});
