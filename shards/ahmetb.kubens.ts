export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmetb',
		repo: 'kubectx',
	},
	urls: [
		'https://github.com/ahmetb/kubectx/releases/download/{github.rawTag}/kubens_v{version}_windows_arm64.zip',
		'https://github.com/ahmetb/kubectx/releases/download/{github.rawTag}/kubens_v{version}_windows_armv7.zip',
		'https://github.com/ahmetb/kubectx/releases/download/{github.rawTag}/kubens_v{version}_windows_x86_64.zip',
	],
});
