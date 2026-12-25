export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xsxdot',
		repo: 'handoff',
	},
	urls: [
		'https://github.com/Xsxdot/handoff/releases/download/v{version}/handoff_v{version}_windows_amd64.zip',
		'https://github.com/Xsxdot/handoff/releases/download/v{version}/handoff_v{version}_windows_arm64.zip',
	],
});
