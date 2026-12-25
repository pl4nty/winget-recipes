export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bceverly',
		repo: 'sysmanage-agent',
	},
	urls: [
		'https://github.com/bceverly/sysmanage-agent/releases/download/v{version}/sysmanage-agent-{version}-windows-x64.msi',
		'https://github.com/bceverly/sysmanage-agent/releases/download/v{version}/sysmanage-agent-{version}-windows-arm64.msi',
	],
});
