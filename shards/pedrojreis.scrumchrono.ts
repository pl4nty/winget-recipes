export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pedrojreis',
		repo: 'ScrumChrono',
	},
	urls: [
		'https://github.com/pedrojreis/ScrumChrono/releases/download/{github.rawTag}/ScrumChrono_Windows_x86_64.zip',
		'https://github.com/pedrojreis/ScrumChrono/releases/download/{github.rawTag}/ScrumChrono_Windows_i386.zip',
		'https://github.com/pedrojreis/ScrumChrono/releases/download/{github.rawTag}/ScrumChrono_Windows_arm64.zip',
	],
});
