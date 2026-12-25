export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hmans',
		repo: 'beans',
	},
	urls: [
		'https://github.com/hmans/beans/releases/download/{github.rawTag}/beans_Windows_arm64.zip',
		'https://github.com/hmans/beans/releases/download/{github.rawTag}/beans_Windows_i386.zip',
		'https://github.com/hmans/beans/releases/download/{github.rawTag}/beans_Windows_x86_64.zip',
	],
});
