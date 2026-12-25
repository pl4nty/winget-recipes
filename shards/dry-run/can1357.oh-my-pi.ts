export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'can1357',
		repo: 'oh-my-pi',
	},
	urls: ['https://github.com/can1357/oh-my-pi/releases/download/v{version}/omp-windows-x64.exe'],
});
