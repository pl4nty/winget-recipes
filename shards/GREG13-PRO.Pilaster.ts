export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GREG13-PRO',
		repo: 'pilaster',
	},
	urls: [
		'https://github.com/GREG13-PRO/pilaster/releases/download/v{version}/Pilaster-{version}-x64-setup.zip',
		'https://github.com/GREG13-PRO/pilaster/releases/download/v{version}/Pilaster-{version}-arm64-setup.zip',
	],
});
