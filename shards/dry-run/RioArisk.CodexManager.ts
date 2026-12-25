export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RioArisk',
		repo: 'codex-auth-manager',
	},
	urls: [
		'https://github.com/RioArisk/codex-auth-manager/releases/download/v{version}/Codex.Manager_{version}_x64_en-US.msi',
	],
});
