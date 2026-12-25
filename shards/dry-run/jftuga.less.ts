export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jftuga',
		repo: 'less-Windows',
		tagRegex: /^less-v/,
	},
	urls: [
		'https://github.com/jftuga/less-Windows/releases/download/{github.rawTag}/less-x86.zip',
		'https://github.com/jftuga/less-Windows/releases/download/{github.rawTag}/less-x64.zip',
		'https://github.com/jftuga/less-Windows/releases/download/{github.rawTag}/less-arm.zip',
		'https://github.com/jftuga/less-Windows/releases/download/{github.rawTag}/less-arm64.zip',
	],
});
