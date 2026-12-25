export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Project-Env',
		repo: 'project-env-shell',
	},
	urls: [
		'https://github.com/Project-Env/project-env-shell/releases/download/v{version}/shell-{version}-windows-amd64-setup.exe',
	],
});
