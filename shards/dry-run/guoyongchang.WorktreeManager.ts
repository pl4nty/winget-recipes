export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'guoyongchang',
		repo: 'worktree-manager',
	},
	urls: [
		'https://github.com/guoyongchang/worktree-manager/releases/download/v{version}/Worktree-Manager-v{version}-Windows-setup.exe',
	],
});
