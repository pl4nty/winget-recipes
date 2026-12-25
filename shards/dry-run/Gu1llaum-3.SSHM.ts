export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gu1llaum-3',
		repo: 'sshm',
	},
	urls: [
		'https://github.com/Gu1llaum-3/sshm/releases/download/v{version}/sshm_Windows_i386.zip',
		'https://github.com/Gu1llaum-3/sshm/releases/download/v{version}/sshm_Windows_x86_64.zip',
	],
});
